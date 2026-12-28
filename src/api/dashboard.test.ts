import { afterEach, expect, it, vi } from 'vitest'
import type { AxiosResponse } from 'axios'
import { apiClient } from './http'
import {
  getRuntimeConnections,
  getDashboardOverview,
  getWorkbenchServices,
  refreshDashboardOverview,
} from './dashboard'

afterEach(() => vi.restoreAllMocks())

it('服务目录兼容空 traceId，保留管理站点配置并拒绝缺失或重复标识', async () => {
  const links = { portainer: 'https://ops.example/', edgeService: 'http://edge.example/' }
  const get = vi.spyOn(apiClient, 'get')
  const services = [
    { key: 'mqtt', connectionId: 'nari.mqtt', linkKey: 'edgeService' },
    { key: 'standard' },
  ]
  get.mockResolvedValueOnce({ data: { code: 0, data: { links, services }, traceId: null } })
  await expect(getWorkbenchServices()).resolves.toEqual({ links, services })
  for (const invalid of [undefined, [{}], [{ key: ' ' }], [{ key: 'a' }, { key: 'a' }]]) {
    get.mockResolvedValueOnce({ data: { code: 0, data: { services: invalid }, traceId: 'trace' } })
    await expect(getWorkbenchServices()).rejects.toMatchObject({
      message: '服务目录格式无效',
      traceId: 'trace',
    })
  }
})

it('读取同源连接缓存，透传取消信号，接受空 traceId', async () => {
  const data = { generatedAt: '2026-11-16T08:00:00Z', refreshAfterSeconds: 15, items: [] }
  const get = vi
    .spyOn(apiClient, 'get')
    .mockResolvedValue({ data: { code: 0, data, traceId: null } } as AxiosResponse)
  const controller = new AbortController()
  expect(await getRuntimeConnections(controller.signal)).toEqual(data)
  expect(get).toHaveBeenCalledWith('/api/v1/dashboard/connections', {
    signal: controller.signal,
    headers: { 'Cache-Control': 'no-cache' },
  })
})

it('HTTP 200 的业务失败不能作为有效快照', async () => {
  vi.spyOn(apiClient, 'get').mockResolvedValue({
    data: { code: 50000, message: '状态服务异常', data: { items: [] } },
  } as AxiosResponse)
  await expect(getRuntimeConnections()).rejects.toThrow('状态服务异常')
})

it('拒绝缺失的快照数据', async () => {
  vi.spyOn(apiClient, 'get').mockResolvedValue({ data: { code: 0, data: null } } as AxiosResponse)
  await expect(getRuntimeConnections()).rejects.toThrow('接口未返回有效连接状态')
})

it('服务目录和提醒通过 GET 读取，手动刷新只发送一次无正文的 POST', async () => {
  const signal = new AbortController().signal
  const options = { signal, headers: { 'Cache-Control': 'no-cache' } }
  const get = vi
    .spyOn(apiClient, 'get')
    .mockResolvedValueOnce({
      data: { code: 0, data: { services: [{ key: 'mqtt' }] } },
    } as AxiosResponse)
    .mockResolvedValueOnce({ data: { code: 0, data: { alerts: [] } } } as AxiosResponse)
  const post = vi
    .spyOn(apiClient, 'post')
    .mockResolvedValue({ data: { code: 0, data: { alerts: ['新提醒'] } } } as AxiosResponse)
  await getWorkbenchServices(signal)
  await getDashboardOverview(signal)
  expect(get).toHaveBeenNthCalledWith(
    1,
    '/api/v1/business/nari-logistics/workbench/services',
    options,
  )
  expect(get).toHaveBeenNthCalledWith(2, '/api/v1/dashboard/overview', options)
  expect(post).not.toHaveBeenCalled()
  expect((await refreshDashboardOverview(signal)).alerts).toEqual(['新提醒'])
  expect(post).toHaveBeenCalledExactlyOnceWith('/api/v1/dashboard/refresh', undefined, { signal })
})

it('目录业务失败保留排障信息，无有效提醒时不能冒充空列表', async () => {
  vi.spyOn(apiClient, 'get')
    .mockResolvedValueOnce({
      data: { code: 50001, data: { services: [] }, message: '未部署', traceId: 'abc' },
    } as AxiosResponse)
    .mockResolvedValueOnce({ data: { code: 0, data: {} } } as AxiosResponse)
  await expect(getWorkbenchServices()).rejects.toMatchObject({ message: '未部署', traceId: 'abc' })
  await expect(getDashboardOverview()).rejects.toThrow('接口未返回有效系统提醒')
})
