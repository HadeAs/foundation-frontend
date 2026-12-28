import { flushPromises, mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
import { defineComponent, ref } from 'vue'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import {
  getDashboardOverview,
  refreshDashboardOverview,
  getWorkbenchServices,
  getRuntimeConnections,
  type RuntimeConnection,
  type RuntimeConnectionsOverview,
} from '@/api/dashboard'
import { getOverviewSettings } from '@/api/workbench-config'
import { refreshWorkbenchDirectory } from '@/composables/workbench-directory'
import { useAuthStore } from '@/stores/auth'
import { menuFixture, sessionFixture } from '@/test/session-fixtures'
import Workbench from './index.vue'
import { connectionState, connectionStates } from './runtime-connections'
import { displayAddress, managementLinks } from './management-links'

vi.mock('@/api/dashboard', () => ({
  getRuntimeConnections: vi.fn(),
  getDashboardOverview: vi.fn(),
  getWorkbenchServices: vi.fn(),
  refreshDashboardOverview: vi.fn(),
}))
vi.mock('@/api/workbench-config', () => ({ getOverviewSettings: vi.fn() }))
const request = vi.mocked(getRuntimeConnections)
const timestamp = '2026-11-16T08:00:00Z'
function item(overrides: Partial<RuntimeConnection> = {}): RuntimeConnection {
  return {
    id: 'db',
    name: '数据库',
    group: 'INTEGRATION',
    kind: 'DATABASE',
    status: 'UP',
    message: '连接正常',
    checkedAt: timestamp,
    lastSuccessAt: timestamp,
    staleAfterSeconds: 30,
    durationMillis: 0,
    consecutiveFailures: 0,
    lastCommunicationAt: null,
    lastCommunicationStatus: null,
    ...overrides,
  }
}
function snapshot(items = [item()]): RuntimeConnectionsOverview {
  return { generatedAt: timestamp, refreshAfterSeconds: 15, items }
}
const stubs = {
  AButton: { template: '<button><slot /></button>' },
  AModal: {
    props: ['title', 'afterClose'],
    template: `<div class="dialog">{{ title }}<slot /><button class="close" @click="afterClose()">关闭</button></div>`,
  },
}
function render() {
  return mount(Workbench, { global: { plugins: [createPinia()], stubs } })
}

const portainerGrant = 'nari:workbench:portainer'
const edgeGrant = 'nari:workbench:edgeService'
function admin(permissions = [portainerGrant, edgeGrant]) {
  return {
    ...sessionFixture([]),
    roles: [
      {
        roleId: 1,
        roleName: '管理员',
        roleCode: 'admin',
        status: 1,
        remark: null,
        version: 0,
        createdTime: null,
        updatedTime: null,
      },
    ],
    permissions,
  }
}

describe('运行连接状态', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(timestamp))
    vi.resetAllMocks()
    vi.spyOn(document, 'hidden', 'get').mockReturnValue(false)
    vi.mocked(getWorkbenchServices).mockResolvedValue({ services: [] })
    vi.mocked(getOverviewSettings).mockResolvedValue(new Map())
    vi.mocked(getDashboardOverview).mockResolvedValue({
      snapshotTime: timestamp,
      snapshotStale: false,
      alerts: [],
    })
    vi.mocked(refreshDashboardOverview).mockResolvedValue({
      snapshotTime: timestamp,
      snapshotStale: false,
      alerts: [],
    })
    request.mockResolvedValue(snapshot())
  })
  afterEach(() => {
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  it('九行按标识合并，同地址分别统计，按异常等级排序，人工核查不计入', async () => {
    const ids = [
      'foundation.mysql',
      'foundation.minio',
      'nari.mqtt',
      'nari.mes.database',
      'nari.wms.database',
      'nari.sap.warehouse',
      'nari.vpn',
    ]
    const services = ids.map((connectionId, i) => ({
      connectionId,
      key: String(i),
      name: '目录' + i,
      address: 'service.example:123',
    }))
    vi.mocked(getWorkbenchServices).mockResolvedValueOnce({
      services: [
        ...services.reverse(),
        { key: 'standard', name: '斯坦德调度' },
        { key: 'ass', name: '老 ASS' },
      ],
    })
    request.mockResolvedValueOnce(
      snapshot([
        item({ id: ids[0], group: 'FOUNDATION' }),
        item({ id: ids[1], group: 'FOUNDATION', status: 'UNCONFIGURED' }),
        item({ id: ids[2], status: 'DISABLED' }),
        item({ id: ids[3], status: 'WARN' }),
        item({ id: ids[4], status: 'DOWN' }),
        item({ id: ids[5], checkedAt: undefined }),
      ]),
    )
    const wrapper = render()
    await flushPromises()
    expect(wrapper.findAll('tbody tr')).toHaveLength(7)
    await wrapper.get('[aria-label="显示基础服务"]').trigger('click')
    const rows = wrapper.findAll('tbody tr')
    expect(rows).toHaveLength(9)
    expect(wrapper.text()).toContain('7 项监测 / 2 项人工核查')
    expect(rows[0].text()).toContain('目录4')
    expect(rows[1].text()).toContain('目录3')
    expect(rows.map((r) => r.get('.status').text())).toEqual([
      '异常',
      '预警',
      '待核实',
      '待核实',
      '正常',
      '已停用',
      '未配置',
      '待核查',
      '待核查',
    ])
    expect(wrapper.get('.overview .status').text()).toBe('1 项异常 · 1 项预警 · 2 项待核实')
    expect(wrapper.findAll('tbody a')).toHaveLength(0)
    wrapper.unmount()
  })

  it('基础服务遵守显式显隐，汇总跨页，过滤后回到有效页', async () => {
    request.mockResolvedValue(
      snapshot([
        item({ id: 'foundation.mysql', name: 'MySQL', group: 'FOUNDATION' }),
        item({ id: 'foundation.minio', name: 'MinIO', group: 'FOUNDATION' }),
        item({ id: 'custom', name: '自定义基础服务', group: 'FOUNDATION' }),
        ...Array.from({ length: 7 }, (_, i) => item({ id: 'service' + i, name: '中间服务' + i })),
        item({ id: 'abnormal', name: '末页服务', status: 'DOWN' }),
      ]),
    )
    vi.mocked(getOverviewSettings).mockResolvedValue(
      new Map([
        ['foundation.mysql', { visible: true, sort: 0 }],
        ['foundation.minio', { visible: false }],
        ['abnormal', { sort: 9999 }],
        ['custom', { sort: 1 }],
        ...Array.from({ length: 7 }, (_, i) => ['service' + i, { sort: 2 }] as const),
      ]),
    )
    const wrapper = render()
    await flushPromises()
    expect(wrapper.get('tbody strong').text()).toBe('MySQL')
    expect(wrapper.text()).not.toContain('MinIO')
    const toggle = wrapper.get('[aria-label="显示基础服务"]')
    await toggle.trigger('click')
    expect(wrapper.text()).not.toContain('MinIO')
    expect(wrapper.text()).toContain('自定义基础服务')
    expect(wrapper.text()).not.toContain('末页服务')
    expect(wrapper.get('.overview .status').text()).toBe('1 项连接异常')
    await wrapper.get('.connections footer button:last-child').trigger('click')
    expect(wrapper.text()).toContain('末页服务')
    await toggle.trigger('click')
    expect(wrapper.findAll('tbody tr')).toHaveLength(9)
    expect(wrapper.get('tbody strong').text()).toBe('MySQL')
    expect(wrapper.find('.connections footer button').exists()).toBe(false)
    wrapper.unmount()
  })

  it('运输挂起仅在有效快照下显示业务提醒，排除汇总仍可查看项目核查', async () => {
    const transport = item({
      id: 'nari.riot.transport',
      name: '运输任务',
      status: 'UNKNOWN',
      message: '运输挂起 2 单',
    })
    const callbacks = item({ id: 'nari.riot.callbacks', status: 'DOWN', message: '回调积压' })
    const settings = vi.mocked(getOverviewSettings)
    settings.mockResolvedValueOnce(new Map()).mockResolvedValue(
      new Map([
        [transport.id, { visible: true, name: '运输检查', sort: 0, summary: false }],
        [callbacks.id, { summary: false }],
      ]),
    )
    request.mockResolvedValue(snapshot([callbacks, transport]))
    const wrapper = render()
    await flushPromises()
    expect(wrapper.text()).not.toContain('运输任务')
    expect(wrapper.get('tbody strong').text()).toBe('斯坦德回调核查')
    expect(wrapper.get('tbody .status').text()).toBe('异常')
    await wrapper.get('.overview button').trigger('click')
    await flushPromises()
    expect(wrapper.get('tbody strong').text()).toBe('运输检查')
    expect(wrapper.get('tbody .status').text()).toBe('业务提醒')
    expect(wrapper.get('tbody .status').classes()).toContain('warning')
    expect(wrapper.findAll('tbody tr').every((tr) => tr.text().includes('项目核查'))).toBe(true)
    expect(wrapper.get('.overview .status').text()).toBe('暂无有效监测')
    await wrapper.get('tbody button').trigger('click')
    expect(wrapper.get('.dialog').text()).toContain('项目核查')
    expect(wrapper.get('.dialog').text()).toContain('运输挂起 2 单')
    await wrapper.get('.close').trigger('click')
    settings.mockResolvedValueOnce(new Map([[transport.id, { visible: true }]]))
    await wrapper.get('.overview button').trigger('click')
    await flushPromises()
    expect(wrapper.get('.overview .status').text()).toBe('1 项异常 · 1 项业务提醒')
    const now = Date.parse(timestamp)
    expect(connectionState(transport, now + 30000, false).label).toBe('待核实')
    expect(connectionState(transport, now, true).label).toBe('待核实')
    expect(connectionState({ ...transport, message: '尚未检测' }, now, false).label).toBe('待核实')
    expect(connectionState({ ...transport, id: callbacks.id }, now, false).label).toBe('待核实')
    wrapper.unmount()
  })

  it('全隐藏不误报正常，配置失败回退默认且保留目录、动态监测和人工项', async () => {
    const links = { portainer: 'https://ops.example/' }
    vi.mocked(getWorkbenchServices).mockResolvedValueOnce({ services: [], links })
    vi.mocked(getOverviewSettings)
      .mockResolvedValueOnce(new Map([['db', { visible: false }]]))
      .mockRejectedValueOnce(new Error('offline'))
    const wrapper = render()
    useAuthStore().user = admin([portainerGrant])
    await flushPromises()
    expect(wrapper.get('.overview .status').text()).toBe('暂无有效监测')
    expect(wrapper.find('tbody').exists()).toBe(false)
    expect(wrapper.get('.shortcuts a').attributes('href')).toBe(links.portainer)
    vi.mocked(getWorkbenchServices).mockResolvedValueOnce({
      links,
      services: [
        { key: 'dir', connectionId: 'db', name: '原始服务' },
        { key: 'other', connectionId: 'db', name: '重复项' },
        { key: 'manual', name: '仅核查' },
      ],
    })
    request.mockResolvedValueOnce(snapshot([item(), item({ id: 'new', name: '动态探针' })]))
    await wrapper.get('.overview button').trigger('click')
    await flushPromises()
    expect(wrapper.text()).toContain('配置读取失败，使用默认展示')
    expect(wrapper.get('.shortcuts a').attributes('href')).toBe(links.portainer)
    expect(wrapper.findAll('tbody strong').map((el) => el.text())).toEqual([
      '原始服务',
      '动态探针',
      '仅核查',
    ])
    expect(wrapper.get('.overview .status').text()).toBe('2 项连接正常')
    wrapper.unmount()
  })

  it('验证弹窗响应 Esc，返回原表格后可重新打开', async () => {
    vi.useRealTimers()
    const wrapper = mount(Workbench, {
      attachTo: document.body,
      global: { plugins: [createPinia()], stubs: { transition: false } },
    })
    try {
      await flushPromises()
      const button = wrapper.get('tbody button')
      await button.trigger('click')
      await vi.waitFor(() => expect(document.querySelector('.ant-modal-wrap .verify')).toBeTruthy())
      const escape = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })
      Object.defineProperty(escape, 'keyCode', { value: 27 })
      document.querySelector('.ant-modal-wrap')!.dispatchEvent(escape)
      await vi.waitFor(() => expect(document.querySelector('.verify')).toBeNull())
      await button.trigger('click')
      await vi.waitFor(() =>
        expect(document.querySelector('.verify')?.textContent).toContain('如何验证'),
      )
    } finally {
      wrapper.unmount()
    }
  })

  it('首次目录路由缺失仍保留运维卡片和真实连接，刷新恢复后只启用匹配的入口', async () => {
    const portainer = 'https://ops.example:9443/'
    vi.mocked(getWorkbenchServices)
      .mockRejectedValueOnce({
        isAxiosError: true,
        response: {
          status: 404,
          data: {
            message: 'No static resource api/v1/business/nari-logistics/workbench/services',
            traceId: 'trace-1',
          },
        },
      })
      .mockResolvedValueOnce({
        services: [],
        links: { portainer, edgeService: 'https://edge.example/' },
      })
    const wrapper = render()
    useAuthStore().user = admin([portainerGrant])
    await flushPromises()
    const panel = wrapper.get('[aria-label="运维快捷入口"]')
    expect(panel.text()).toContain('Portainer')
    expect(panel.text()).not.toContain('EdgeService')
    expect(panel.text()).toContain('服务目录暂不可用')
    expect(panel.find('a').exists()).toBe(false)
    expect(wrapper.get('[role="alert"]').text()).toContain('trace-1')
    expect(wrapper.get('tbody .status').text()).toBe('正常')
    await wrapper.get('.overview button').trigger('click')
    await flushPromises()
    expect(panel.get('a').attributes('href')).toBe(portainer)
    expect(panel.text()).not.toContain('EdgeService')
    expect(wrapper.find('[role="alert"]').exists()).toBe(false)
    wrapper.unmount()
  })

  it('入口未配置、账号未授权和目录拒绝访问时分别说明，不泄露站点地址', async () => {
    vi.mocked(getWorkbenchServices)
      .mockResolvedValueOnce({ services: [] })
      .mockResolvedValueOnce({
        services: [],
        links: { portainer: 'https://ops.example/', edgeService: 'https://edge.example/' },
      })
      .mockRejectedValueOnce({ isAxiosError: true, response: { status: 403 } })
    const wrapper = render()
    useAuthStore().user = admin()
    await flushPromises()
    const panel = wrapper.get('.shortcuts')
    expect(panel.text()).toContain('未配置')
    expect(panel.find('a').exists()).toBe(false)
    useAuthStore().user = sessionFixture([menuFixture({ externalUrl: 'https://ops.example/' })])
    await wrapper.get('.overview button').trigger('click')
    await flushPromises()
    expect(panel.text()).toContain('当前账号没有运维入口权限')
    expect(panel.html()).not.toContain('example')
    expect(panel.text()).not.toContain('Portainer')
    await wrapper.get('.overview button').trigger('click')
    await flushPromises()
    expect(panel.text()).toContain('无权读取服务目录')
    expect(panel.find('a').exists()).toBe(false)
    wrapper.unmount()
  })

  it('启用管理员按平台授权，不依赖菜单，撤权和断网时首页与验证弹窗同步撤下地址', async () => {
    const links = {
      portainer: 'https://ops.example:9443/',
      edgeService: 'http://edge.example:18280/',
    }
    vi.mocked(getWorkbenchServices).mockResolvedValueOnce({
      links,
      services: [
        {
          key: 'mqtt',
          connectionId: 'nari.mqtt',
          name: '物流 MQTT',
          protocol: 'HTTP',
          purpose: '扫码',
          verification: '查看客户端列表',
          linkKey: 'edgeService',
        },
      ],
    })
    request.mockResolvedValue(
      snapshot([item({ id: 'nari.mqtt', lastCommunicationStatus: 'FAILURE' })]),
    )
    const wrapper = render()
    await flushPromises()
    expect(wrapper.find('a').exists()).toBe(false)
    const menu = menuFixture({ externalUrl: 'https://ops.example:9443' })
    const auth = useAuthStore()
    auth.user = { ...admin([portainerGrant]), menus: [{ ...menu, visible: false }] }
    await flushPromises()
    expect(wrapper.findAll('a')).toHaveLength(1)
    expect(wrapper.get('a').attributes()).toMatchObject({
      target: '_blank',
      rel: 'noopener noreferrer',
      href: links.portainer,
    })
    await wrapper.get('tbody button').trigger('click')
    expect(wrapper.find('.dialog a').exists()).toBe(false)
    auth.user = admin()
    await flushPromises()
    expect(wrapper.get('.dialog').text()).toContain('查看客户端列表')
    expect(wrapper.get('.dialog').text()).toContain('通信结果失败')
    expect(wrapper.get('.dialog a').attributes()).toMatchObject({
      target: '_blank',
      rel: 'noopener noreferrer',
      href: links.edgeService,
    })
    auth.user = admin([portainerGrant])
    await flushPromises()
    expect(wrapper.html()).not.toContain('edge.example')
    expect(wrapper.find('.dialog a').exists()).toBe(false)
    auth.user = admin()
    await wrapper.get('.close').trigger('click')
    expect(wrapper.find('.dialog').exists()).toBe(false)
    await wrapper.get('tbody button').trigger('click')
    expect(wrapper.get('.dialog').text()).toContain('客户端在线不代表扫码成功')
    expect(wrapper.findAll('a')).toHaveLength(3)
    vi.mocked(getWorkbenchServices).mockRejectedValueOnce(new Error())
    request.mockRejectedValueOnce(new Error())
    await wrapper.get('.overview button').trigger('click')
    await flushPromises()
    expect(wrapper.text()).toContain('服务目录读取失败')
    expect(wrapper.text()).toContain('数据已过期')
    expect(wrapper.findAll('a')).toHaveLength(0)
    expect(wrapper.html()).not.toContain('example')
    expect(wrapper.get('tbody .status').text()).toBe('待核实')
    wrapper.unmount()
  })

  it('配置保存后用新目录更新已打开的验证弹窗，停用不回退，MQTT Broker 不变', async () => {
    const services = [
      {
        key: 'mqtt',
        connectionId: 'nari.mqtt',
        name: '物流 MQTT',
        address: 'broker.example:1883',
        linkKey: 'edgeService',
      },
    ]
    request.mockResolvedValue(snapshot([item({ id: 'nari.mqtt' })]))
    const get = vi.mocked(getWorkbenchServices)
    const portainer = 'https://ops.example/'
    get
      .mockResolvedValueOnce({
        services,
        links: { portainer, edgeService: 'https://old.example/' },
      })
      .mockResolvedValueOnce({
        services,
        links: { portainer, edgeService: 'https://new.example/' },
      })
      .mockResolvedValueOnce({ services, links: { portainer } })
    const wrapper = render()
    useAuthStore().user = admin()
    await flushPromises()
    await wrapper.get('tbody button').trigger('click')
    expect(wrapper.get('.dialog a').attributes('href')).toBe('https://old.example/')
    await refreshWorkbenchDirectory()
    await flushPromises()
    expect(wrapper.get('.dialog a').attributes('href')).toBe('https://new.example/')
    expect(wrapper.get('.shortcuts .edgeService').attributes('href')).toBe('https://new.example/')
    await refreshWorkbenchDirectory()
    await flushPromises()
    expect(wrapper.find('.dialog a').exists()).toBe(false)
    expect(wrapper.get('.dialog').text()).toContain('broker.example:1883')
    expect(wrapper.findAll('a')).toHaveLength(1)
    expect(wrapper.get('.shortcuts a').attributes('href')).toBe(portainer)
    expect(get).toHaveBeenCalledTimes(3)
    expect(getOverviewSettings).toHaveBeenCalledOnce()
    wrapper.unmount()
  })

  it('保存后新目录优先，忽略迟到的旧地址；刷新失败时也不回退', async () => {
    const get = vi.mocked(getWorkbenchServices)
    let finish!: () => void
    get
      .mockImplementationOnce(
        () =>
          new Promise((resolve) => {
            finish = () => resolve({ services: [], links: { portainer: 'https://old.example/' } })
          }),
      )
      .mockResolvedValueOnce({ services: [], links: { portainer: 'https://new.example/' } })
      .mockRejectedValueOnce(new Error('offline'))
    const wrapper = render()
    useAuthStore().user = admin()
    await refreshWorkbenchDirectory()
    expect(get.mock.calls[0]![0]!.aborted).toBe(true)
    finish()
    await flushPromises()
    expect(wrapper.get('.shortcuts a').attributes('href')).toBe('https://new.example/')
    await expect(refreshWorkbenchDirectory()).rejects.toThrow('offline')
    await flushPromises()
    expect(wrapper.find('.shortcuts a').exists()).toBe(false)
    expect(wrapper.get('.shortcuts').text()).toContain('服务目录暂不可用')
    wrapper.unmount()
  })

  it('仅启用的 admin 角色与精确的平台权限同时存在才有入口', () => {
    const links = { edgeService: 'https://edge.example' }
    const user = admin()
    const role = user.roles[0]!
    for (const invalid of [
      null,
      sessionFixture([]),
      { ...user, roles: [] },
      { ...user, roles: [{ ...role, status: 0 }] },
      { ...user, roles: [{ ...role, roleCode: 'ADMIN' }] },
      admin([]),
      admin(['*', 'nari:workbench:edgeservice']),
    ])
      expect(managementLinks(links, invalid)).toEqual([])
    expect(managementLinks(links, admin([edgeGrant]))).toMatchObject([
      { href: 'https://edge.example/' },
    ])
  })

  it('拒绝非管理首页和携带凭证的链接，单项异常不禁用另一个平台', () => {
    for (const url of [
      'javascript:alert(1)',
      '//fake',
      'http://user:pw@ops.example',
      'https://ops.example/?token=foo',
      'http://ops.example/path',
      'https://ops.example#fragment',
    ]) {
      const sites = managementLinks({ edgeService: url, portainer: 'https://ops.example' }, admin())
      expect(sites.map((site) => site.href)).toEqual(['https://ops.example/', undefined])
    }
    expect(displayAddress('jdbc:mysql://db:1234/path')).toBe('未配置')
    expect(displayAddress('name:pw@host')).toBe('未配置')
    expect(displayAddress('host:1234')).toBe('host:1234')
  })

  it('首次无快照显示横线，连接独立更新，有效空快照才显示零', async () => {
    vi.mocked(getDashboardOverview)
      .mockRejectedValueOnce(new Error())
      .mockResolvedValueOnce({ snapshotStale: true, alerts: [] })
    const wrapper = render()
    await flushPromises()
    expect(wrapper.get('.count').text()).toBe('—')
    expect(wrapper.get('.overview .status').text()).toBe('1 项连接正常')
    await vi.advanceTimersByTimeAsync(15000)
    expect(wrapper.get('.count').text()).toBe('—')
    await vi.advanceTimersByTimeAsync(15000)
    expect(wrapper.get('.count').text()).toBe('0')
    expect(wrapper.text()).toContain('暂无需要关注的运行信息')
    wrapper.unmount()
  })

  it('四路独立加载，轮询不刷目录和配置，手动不重复提交，快照过期或失败保留历史提醒和时间', async () => {
    const alerts = ['昨天登录失败', '昨日任务失败', '昨天登录失败', '<img src=x>']
    vi.mocked(getDashboardOverview)
      .mockResolvedValueOnce({ snapshotTime: timestamp, alerts })
      .mockResolvedValueOnce({ snapshotTime: timestamp, snapshotStale: true, alerts: [] })
    vi.mocked(refreshDashboardOverview).mockRejectedValueOnce(new Error())
    const wrapper = render()
    await flushPromises()
    expect(wrapper.get('.count').text()).toBe('3')
    expect(wrapper.findAll('.note').map((el) => el.text())).toEqual(alerts.slice(0, 2))
    await wrapper.get('.pages button:last-child').trigger('click')
    expect(wrapper.find('.note img').exists()).toBe(false)
    expect(wrapper.get('.note').text()).toBe('<img src=x>')
    await vi.advanceTimersByTimeAsync(15000)
    expect(getWorkbenchServices).toHaveBeenCalledTimes(1)
    expect(getOverviewSettings).toHaveBeenCalledTimes(1)
    expect(getDashboardOverview).toHaveBeenCalledTimes(2)
    expect(refreshDashboardOverview).not.toHaveBeenCalled()
    expect(wrapper.text()).toContain('快照已过期')
    expect(wrapper.get('.count').text()).toBe('3')
    const button = wrapper.get('.overview button')
    await Promise.all([button.trigger('click'), button.trigger('click')])
    await flushPromises()
    expect(getWorkbenchServices).toHaveBeenCalledTimes(2)
    expect(getOverviewSettings).toHaveBeenCalledTimes(2)
    expect(refreshDashboardOverview).toHaveBeenCalledTimes(1)
    expect(getDashboardOverview).toHaveBeenCalledTimes(2)
    expect(wrapper.get('.snapshot').text()).toContain('2026-11-16 16:00:00')
    expect(wrapper.get('.count').text()).toBe('3')
    expect(wrapper.get('.overview .status').text()).toBe('1 项连接正常')
    wrapper.unmount()
  })

  for (const status of Object.keys(connectionStates) as (keyof typeof connectionStates)[]) {
    it(`展示 ${status} 的文字与颜色`, () => {
      expect(connectionState(item({ status }), Date.parse(timestamp), false)).toMatchObject(
        connectionStates[status],
      )
    })
  }

  it('过期、缺失检查时间和查询失败不能继续显示正常', () => {
    expect(connectionState(item(), Date.parse(timestamp) + 30000, false).label).toBe('待核实')
    expect(
      connectionState(item({ checkedAt: undefined }), Date.parse(timestamp), false).label,
    ).toBe('待核实')
    expect(connectionState(item(), Date.parse(timestamp), true).label).toBe('待核实')
    expect(
      connectionState(
        item({ status: 'DISABLED', checkedAt: undefined }),
        Date.parse(timestamp),
        false,
      ).label,
    ).toBe('已停用')
  })

  it('缺少快照时间、有效期或状态均不推断为正常', () => {
    expect(connectionState(item(), NaN, false).label).toBe('待核实')
    expect(
      connectionState(item({ staleAfterSeconds: undefined }), Date.parse(timestamp), false).label,
    ).toBe('待核实')
    expect(connectionState(item({ status: undefined }), Date.parse(timestamp), false).label).toBe(
      '待核实',
    )
  })

  it('缺少分组或 ID 的连接不影响其他服务展示，SAP 保留后端探测说明', async () => {
    request.mockResolvedValueOnce(
      snapshot([
        item({ id: 'nari.sap.warehouse', group: 'INTEGRATION', name: 'SAP', message: 'TCP 可达' }),
        item({ id: undefined, group: 'INTEGRATION', name: '外部连接' }),
        item({ id: undefined, group: undefined, status: undefined, name: '待识别连接' }),
      ]),
    )
    const wrapper = render()
    await flushPromises()
    await wrapper.get('[aria-label="查看验证 SAP"]').trigger('click')
    expect(wrapper.text()).toContain('TCP 可达')
    await wrapper.get('.close').trigger('click')
    expect(wrapper.text()).toContain('外部连接')
    await wrapper.get('[aria-label="查看验证 待识别连接"]').trigger('click')
    expect(wrapper.text()).toContain('未分组')
    expect(wrapper.text()).toContain('待识别连接')
    expect(wrapper.text()).toContain('待核实')
    wrapper.unmount()
  })

  it('按服务端间隔刷新，失败保留旧数据并标记未知，恢复后清除错误', async () => {
    const wrapper = render()
    await flushPromises()
    expect(wrapper.text()).toContain('数据库')
    expect(wrapper.find('tbody .status').text()).toBe('正常')
    request.mockRejectedValueOnce({ isAxiosError: true, response: { status: 403 } })
    await vi.advanceTimersByTimeAsync(15000)
    await flushPromises()
    expect(wrapper.text()).toContain('访问被拒绝')
    expect(wrapper.text()).toContain('数据库')
    expect(wrapper.find('tbody .status').text()).toBe('待核实')
    request.mockResolvedValueOnce({ ...snapshot(), refreshAfterSeconds: 5 })
    await wrapper.get('button').trigger('click')
    await flushPromises()
    expect(wrapper.find('[role="alert"]').exists()).toBe(false)
    expect(refreshDashboardOverview).toHaveBeenCalledTimes(1)
    await vi.advanceTimersByTimeAsync(5000)
    expect(request).toHaveBeenCalledTimes(4)
    wrapper.unmount()
    await vi.advanceTimersByTimeAsync(60000)
    expect(request).toHaveBeenCalledTimes(4)
  })

  it('首次失败显示未知而不是空数据，空响应单独展示空态', async () => {
    request.mockRejectedValueOnce(new Error('offline'))
    const wrapper = render()
    await flushPromises()
    expect(wrapper.text()).toContain('连接状态待核实，请刷新重试')
    request.mockResolvedValueOnce(snapshot([]))
    await wrapper.get('button').trigger('click')
    await flushPromises()
    expect(wrapper.text()).toContain('暂无连接状态')
    wrapper.unmount()
  })

  it('同状态下基础服务在前，保留组内返回顺序，详情保留零值和空时间', async () => {
    request.mockResolvedValueOnce(
      snapshot([
        item({ id: 'z', group: 'INTEGRATION', name: 'MES' }),
        item({ id: 'b', group: 'FOUNDATION', name: '缓存' }),
        item({ id: 'a', group: 'FOUNDATION', name: '数据库' }),
      ]),
    )
    const wrapper = render()
    await flushPromises()
    await wrapper.get('[aria-label="显示基础服务"]').trigger('click')
    expect(wrapper.findAll('tbody strong').map((el) => el.text())).toEqual([
      '缓存',
      '数据库',
      'MES',
    ])
    await wrapper.get('tbody button').trigger('click')
    expect(wrapper.get('.dialog').text()).toContain('0 ms')
    expect(wrapper.get('.dialog').text()).toContain('未配置')
    expect(wrapper.get('.dialog').text()).not.toContain('通信结果')
    wrapper.unmount()
  })

  it('浏览器隐藏时取消请求，恢复后忽略过期请求响应', async () => {
    let resolveOld!: (data: RuntimeConnectionsOverview) => void
    request.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          resolveOld = resolve
        }),
    )
    const wrapper = render()
    const signal = request.mock.calls[0]![0]!
    vi.spyOn(document, 'hidden', 'get').mockReturnValue(true)
    document.dispatchEvent(new Event('visibilitychange'))
    expect(signal.aborted).toBe(true)
    await vi.advanceTimersByTimeAsync(60000)
    expect(request).toHaveBeenCalledTimes(1)
    vi.spyOn(document, 'hidden', 'get').mockReturnValue(false)
    document.dispatchEvent(new Event('visibilitychange'))
    await flushPromises()
    resolveOld(snapshot([item({ name: '旧数据' })]))
    await flushPromises()
    expect(wrapper.text()).not.toContain('旧数据')
    expect(wrapper.text()).toContain('数据库')
    wrapper.unmount()
  })

  it('工作台被 KeepAlive 缓存时停止轮询，重新进入立即刷新', async () => {
    const visible = ref(true)
    const Host = defineComponent({
      components: { Workbench },
      setup: () => ({ visible }),
      template: '<KeepAlive><Workbench v-if="visible" /></KeepAlive>',
    })
    const wrapper = mount(Host, { global: { plugins: [createPinia()], stubs } })
    await flushPromises()
    expect(request).toHaveBeenCalledTimes(1)
    visible.value = false
    await flushPromises()
    await vi.advanceTimersByTimeAsync(60000)
    expect(request).toHaveBeenCalledTimes(1)
    visible.value = true
    await flushPromises()
    expect(request).toHaveBeenCalledTimes(2)
    wrapper.unmount()
  })

  it('查询进行中不重复发起请求，401 后不继续自动轮询', async () => {
    let reject!: (cause: unknown) => void
    request.mockImplementationOnce(
      () =>
        new Promise((_, fail) => {
          reject = fail
        }),
    )
    const wrapper = render()
    await wrapper.get('button').trigger('click')
    expect(request).toHaveBeenCalledTimes(1)
    reject({ isAxiosError: true, response: { status: 401 } })
    await flushPromises()
    await vi.advanceTimersByTimeAsync(60000)
    expect(request).toHaveBeenCalledTimes(1)
    wrapper.unmount()
  })
})
