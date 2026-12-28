import { flushPromises, mount } from '@vue/test-utils'
import { Button, Checkbox, Input, Select, message } from 'ant-design-vue'
import { afterEach, expect, it, vi } from 'vitest'
import { apiClient } from '@/api/http'
import OverviewConfigModal from './OverviewConfigModal.vue'

const key = 'nari.workbench.overview'
const path = '/api/v1/system/configs/key/' + key
const record = {
  configId: 23,
  configKey: key,
  version: 0,
  configValue:
    '{"legacy":{"name":"历史项"},"foundation.mysql":{"visible":true,"name":"数据库"},"nari.riot.transport":{"visible":true,"summary":false,"sort":0}}',
}
const services = [
  { key: 'db', name: 'MySQL', connectionId: 'foundation.mysql' },
  { key: 'transport', name: '运输任务', connectionId: 'nari.riot.transport' },
  { key: 'manual', name: '人工核对' },
]
const items = [
  { id: 'foundation.mysql', name: '重复项', group: 'FOUNDATION' },
  { id: 'erp', name: '动态服务' },
]
const wrappers: ReturnType<typeof mount>[] = []
function open(firstRecord: unknown = record) {
  const get = vi.spyOn(apiClient, 'get').mockImplementation(async (url) => {
    const data = url === path ? record : url.endsWith('/services') ? { services } : { items }
    return { data: { code: 0, data } }
  })
  get.mockResolvedValueOnce({ data: { code: 0, data: firstRecord } })
  const put = vi.spyOn(apiClient, 'put').mockResolvedValue({ data: { code: 0, data: record } })
  const wrapper = mount(OverviewConfigModal, {
    global: {
      stubs: {
        AModal: { template: '<section><slot/><footer><slot name="footer"/></footer></section>' },
      },
    },
  })
  wrappers.push(wrapper)
  function button(text: string) {
    return wrapper.findAllComponents(Button).find((btn) => btn.text().replace(/\s/g, '') === text)!
  }
  return { wrapper, button, get, put }
}
afterEach(() => {
  wrappers.splice(0).forEach((w) => w.unmount())
  vi.restoreAllMocks()
  message.destroy()
})

it('按标识合并和回显，保留目录外历史项及隐藏前的汇总偏好，只提交非默认设置', async () => {
  const { wrapper, button, get, put } = open()
  expect(button('保存').props('disabled')).toBe(true)
  await flushPromises()
  expect(get.mock.calls.map(([url]) => url)).toEqual([
    path,
    '/api/v1/business/nari-logistics/workbench/services',
    '/api/v1/dashboard/connections',
  ])
  expect(wrapper.findAll('tbody tr')).toHaveLength(4)
  expect(wrapper.text()).toContain('人工核对')
  expect(wrapper.text()).not.toContain('重复项')
  const [db, transport, , erp] = wrapper.findAll('tbody tr')
  expect(db!.getComponent(Select).props('options')).toHaveLength(3)
  expect(db!.getComponent(Input).props('value')).toBe('数据库')
  db!.getComponent(Select).vm.$emit('update:value', 'auto')
  await db!.getComponent(Input).get('input').setValue('')
  const visibility = transport!.getComponent(Select)
  const summary = transport!.getComponent(Checkbox)
  expect(visibility.props('value')).toBe('show')
  expect(visibility.props('options')).toHaveLength(2)
  expect(transport!.findAllComponents(Input)[1]!.props('value')).toBe('0')
  visibility.vm.$emit('update:value', 'hide')
  await flushPromises()
  expect(summary.props('disabled')).toBe(true)
  visibility.vm.$emit('update:value', 'show')
  await flushPromises()
  expect(summary.props('checked')).toBe(false)
  expect(summary.props('disabled')).toBe(false)
  await erp!.getComponent(Input).get('input').setValue('  对账  ')
  await button('保存').trigger('click')
  await flushPromises()
  expect(put).toHaveBeenCalledWith('/api/v1/system/configs/23', {
    configKey: key,
    version: 0,
    configValue: JSON.stringify({
      legacy: { name: '历史项' },
      'nari.riot.transport': { visible: true, sort: 0, summary: false },
      erp: { name: '对账' },
    }),
  })
  expect(wrapper.emitted('saved')).toHaveLength(1)
  expect(wrapper.emitted('close')).toHaveLength(1)
})

it.each(['取消', '保存'])('恢复默认后点击%s，仅保存才写入空对象字符串', async (action) => {
  const { wrapper, button, put } = open()
  await flushPromises()
  await button('恢复默认').trigger('click')
  expect(put).not.toHaveBeenCalled()
  expect(wrapper.getComponent(Select).props('value')).toBe('auto')
  expect(wrapper.findAllComponents(Select)[1]!.props('value')).toBe('hide')
  await button(action).trigger('click')
  await flushPromises()
  if (action === '保存')
    expect(put).toHaveBeenCalledWith('/api/v1/system/configs/23', {
      configKey: key,
      version: 0,
      configValue: '{}',
    })
  else expect(put).not.toHaveBeenCalled()
  expect(wrapper.emitted('close')).toHaveLength(1)
})

it('保存时锁定提交和关闭，HTTP 409 后不重复写入', async () => {
  const { button, put, wrapper } = open()
  await flushPromises()
  let reject!: (error: unknown) => void
  put.mockImplementationOnce(
    () =>
      new Promise((_, fail) => {
        reject = fail
      }),
  )
  const save = button('保存')
  await Promise.all([save.trigger('click'), save.trigger('click')])
  expect(put).toHaveBeenCalledTimes(1)
  expect(save.props('loading')).toBe(true)
  expect(button('取消').props('disabled')).toBe(true)
  expect(button('恢复默认').props('disabled')).toBe(true)
  reject({ isAxiosError: true, response: { status: 409 } })
  await flushPromises()
  expect(wrapper.text()).toContain('配置已被其他用户修改')
  expect(save.props('disabled')).toBe(true)
  expect(wrapper.emitted('close')).toBeUndefined()
})

it('缺失配置时禁止保存及自动创建，重新读取成功方可保存', async () => {
  const post = vi.spyOn(apiClient, 'post')
  const { button, get, put, wrapper } = open(null)
  await flushPromises()
  expect(wrapper.text()).toContain('配置不可用')
  expect(button('保存').props('disabled')).toBe(true)
  await button('保存').trigger('click')
  expect(put).not.toHaveBeenCalled()
  await button('重试').trigger('click')
  await flushPromises()
  expect(get).toHaveBeenCalledTimes(6)
  expect(post).not.toHaveBeenCalled()
  expect(button('保存').props('disabled')).toBe(false)
})

it('后端校验失败展示错误并保留草稿，冲突阻止使用旧版本继续保存', async () => {
  const { button, get, put, wrapper } = open()
  await flushPromises()
  put.mockRejectedValueOnce({
    isAxiosError: true,
    response: { status: 400, data: { message: '名称不符合要求' } },
  })
  await button('保存').trigger('click')
  await flushPromises()
  expect(wrapper.text()).toContain('名称不符合要求')
  expect(wrapper.emitted('close')).toBeUndefined()
  expect(button('保存').props('disabled')).toBe(false)
  expect(get).toHaveBeenCalledTimes(3)
  put.mockResolvedValueOnce({ data: { code: 40900 } })
  await button('保存').trigger('click')
  await flushPromises()
  expect(wrapper.getComponent(Input).props('value')).toBe('数据库')
  expect(wrapper.text()).toContain('配置已被其他用户修改，请关闭后重新打开')
  expect(button('保存').props('disabled')).toBe(true)
  expect(wrapper.emitted('close')).toBeUndefined()
  expect(put).toHaveBeenCalledTimes(2)
})
