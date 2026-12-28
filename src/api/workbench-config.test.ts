import { afterEach, expect, it, vi } from 'vitest'
import { createConfig, updateConfig } from './config'
import { apiClient } from './http'
import { getOverviewSettings } from './workbench-config'

afterEach(() => vi.restoreAllMocks())

it.each([
  [' Nari.Workbench.Overview ', '运行概览配置'],
  [' Nari.Workbench.Links ', '运维快捷入口配置'],
])('普通参数新增和改名不能使用保留键 %s', async (configKey, name) => {
  const post = vi.spyOn(apiClient, 'post')
  const put = vi.spyOn(apiClient, 'put')
  const body = { configKey, configValue: '{}' }
  await expect(createConfig(body)).rejects.toThrow(name)
  await expect(updateConfig(2, body, 0)).rejects.toThrow(name)
  expect(post).not.toHaveBeenCalled()
  expect(put).not.toHaveBeenCalled()
})

it('首页只解析一次 data 字符串，拒绝非法或双重序列化配置', async () => {
  const get = vi.spyOn(apiClient, 'get')
  const signal = new AbortController().signal
  const value = '{"db":{"visible":false,"sort":0}}'
  get.mockResolvedValueOnce({ data: { code: 0, data: value } })
  expect((await getOverviewSettings(signal)).get('db')).toEqual({ visible: false, sort: 0 })
  expect(get).toHaveBeenCalledWith(
    '/api/v1/system/configs/value/nari.workbench.overview',
    expect.objectContaining({ signal }),
  )
  for (const data of [
    null,
    '[]',
    {},
    JSON.stringify(value),
    '{"db":{"visible":"false"}}',
    '{"db":{"sort":-1}}',
  ]) {
    get.mockResolvedValueOnce({ data: { code: 0, data } })
    await expect(getOverviewSettings(signal)).rejects.toThrow('配置')
  }
})
