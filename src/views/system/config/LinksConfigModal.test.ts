import { flushPromises, mount } from '@vue/test-utils'
import { Button, RadioGroup, message } from 'ant-design-vue'
import { afterEach, expect, it, vi } from 'vitest'
import { apiClient } from '@/api/http'
import LinksConfigModal from './LinksConfigModal.vue'

const configKey = 'nari.workbench.links'
const path = '/api/v1/system/configs/key/' + configKey
const directory = '/api/v1/business/nari-logistics/workbench/services'
const record = { configKey, configId: 12, version: 0, configValue: '{}' }
const links = { portainer: 'https://ops.example/', edgeService: 'http://edge.example:8080/' }
const wrappers: ReturnType<typeof mount>[] = []
function open(config: unknown = record, failPreview = false) {
  const get = vi.spyOn(apiClient, 'get').mockImplementation(async (url) => {
    if (failPreview && url === directory) throw new Error()
    const data = url === path ? config : { services: [], links }
    return { data: { code: 0, data } }
  })
  const put = vi.spyOn(apiClient, 'put').mockResolvedValue({ data: { code: 0 } })
  const wrapper = mount(LinksConfigModal, {
    global: {
      stubs: {
        AModal: { template: '<div><slot/><footer><slot name="footer"/></footer></div>' },
      },
    },
  })
  wrappers.push(wrapper)
  function button(label: string) {
    return wrapper.findAllComponents(Button).find((btn) => btn.text().replace(/\s/g, '') === label)!
  }
  function modes() {
    return wrapper.findAllComponents(RadioGroup)
  }
  return { wrapper, get, put, button, modes }
}
afterEach(() => {
  wrappers.splice(0).forEach((wrapper) => wrapper.unmount())
  vi.restoreAllMocks()
  message.destroy()
})

it('生效地址只读预览，部署项不回填，单独停用保存 null 并重读目录', async () => {
  const { wrapper, get, put, button, modes } = open()
  expect(button('保存').props('disabled')).toBe(true)
  await flushPromises()
  expect(get.mock.calls.map(([url]) => url)).toEqual([path, directory])
  expect(wrapper.text()).toContain(links.portainer)
  expect(wrapper.text()).toContain(links.edgeService)
  expect(wrapper.find('a').exists()).toBe(false)
  expect(modes().map((mode) => mode.props('value'))).toEqual(['default', 'default'])
  await modes()[0]!.get('input[value="disabled"]').setValue()
  await button('保存').trigger('click')
  await flushPromises()
  expect(put).toHaveBeenCalledWith('/api/v1/system/configs/12', {
    configKey,
    version: 0,
    configValue: '{"portainer":null}',
  })
  expect(get.mock.calls.map(([url]) => url)).toEqual([path, directory, directory])
  expect(wrapper.emitted('saved')).toHaveLength(1)
  expect(wrapper.emitted('close')).toHaveLength(1)
})

it('无预览也能修改原始配置，保留另一项；拒绝非法地址，400 后保留输入和原因', async () => {
  const { wrapper, button, put, modes } = open(
    { ...record, configValue: '{"portainer":"http://a.example","edgeService":null}' },
    true,
  )
  await flushPromises()
  expect(wrapper.text()).toContain('服务目录暂不可用')
  expect(modes().map((mode) => mode.props('value'))).toEqual(['custom', 'disabled'])
  await modes()[1]!.get('input[value="custom"]').setValue()
  const input = wrapper.get('input[aria-label="EdgeService 自定义地址"]')
  expect(button('保存').props('disabled')).toBe(true)
  await input.setValue('https://a.example/path')
  await button('保存').trigger('click')
  expect(put).not.toHaveBeenCalled()
  put.mockRejectedValueOnce({
    isAxiosError: true,
    response: { status: 400, data: { message: '主机未受信任' } },
  })
  await input.setValue('https://b.example')
  await button('保存').trigger('click')
  await flushPromises()
  expect(put).toHaveBeenCalledWith('/api/v1/system/configs/12', {
    configKey,
    version: 0,
    configValue: '{"portainer":"http://a.example","edgeService":"https://b.example"}',
  })
  expect(wrapper.text()).toContain('主机未受信任')
  expect((input.element as HTMLInputElement).value).toBe('https://b.example')
  expect(wrapper.emitted('close')).toBeUndefined()
  expect(button('保存').props('disabled')).toBe(false)
})

it.each(['取消', '保存'])('恢复默认后%s，只有保存才会提交空对象', async (action) => {
  const { button, modes, put } = open({
    ...record,
    configValue: '{"portainer":null,"edgeService":"http://a.example"}',
  })
  await flushPromises()
  await button('恢复默认').trigger('click')
  expect(modes().map((mode) => mode.props('value'))).toEqual(['default', 'default'])
  expect(put).not.toHaveBeenCalled()
  await button(action).trigger('click')
  await flushPromises()
  if (action === '保存')
    expect(put).toHaveBeenCalledWith('/api/v1/system/configs/12', {
      configKey,
      version: 0,
      configValue: '{}',
    })
  else expect(put).not.toHaveBeenCalled()
})

it.each([
  null,
  { ...record, version: null },
  { ...record, configId: 0 },
  { ...record, configKey: 'other' },
  { ...record, configValue: 'invalid' },
])('缺失或损坏的配置不可覆盖或自动创建，提示核查 V106', async (data) => {
  const post = vi.spyOn(apiClient, 'post')
  const { button, wrapper, put } = open(data)
  await flushPromises()
  expect(wrapper.text()).toContain('V106')
  expect(button('保存').props('disabled')).toBe(true)
  await button('保存').trigger('click')
  expect(put).not.toHaveBeenCalled()
  expect(post).not.toHaveBeenCalled()
})

it.each(['HTTP 409', '业务码 40900'])(
  '%s 时保留草稿，重读前禁止覆盖，提交时禁止重复保存和关闭',
  async (kind) => {
    const { wrapper, button, get, put, modes } = open()
    await flushPromises()
    await modes()[0]!.get('input[value="disabled"]').setValue()
    let finish!: () => void
    put.mockImplementationOnce(
      () =>
        new Promise((resolve, reject) => {
          finish = () =>
            kind === 'HTTP 409'
              ? reject({ isAxiosError: true, response: { status: 409 } })
              : resolve({ data: { code: 40900, traceId: 'trace-id' } })
        }),
    )
    const save = button('保存')
    await Promise.all([save.trigger('click'), save.trigger('click')])
    expect(save.props('loading')).toBe(true)
    expect(button('取消').props('disabled')).toBe(true)
    finish()
    await flushPromises()
    expect(wrapper.text()).toContain('请重新读取')
    expect(modes()[0]!.props('value')).toBe('disabled')
    expect(save.props('disabled')).toBe(true)
    await save.trigger('click')
    expect(put).toHaveBeenCalledOnce()
    get.mockResolvedValueOnce({ data: { code: 0, data: { ...record, version: 4 } } })
    await button('重新读取').trigger('click')
    await flushPromises()
    expect(modes()[0]!.props('value')).toBe('default')
    await save.trigger('click')
    expect(put).toHaveBeenLastCalledWith('/api/v1/system/configs/12', {
      configKey,
      version: 4,
      configValue: '{}',
    })
  },
)
