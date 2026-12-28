import type { components } from '@/types/api'
import type { components as BusinessComponents } from '@/types/business-api'

import { apiClient, ApiError, type ApiResult } from './http'

export type DashboardOverview = components['schemas']['DashboardOverview']
export type RuntimeConnection = components['schemas']['RuntimeConnectionStatus']
export type RuntimeConnectionsOverview = components['schemas']['RuntimeConnectionsOverview']

type DirectoryResponse = BusinessComponents['schemas']['WorkbenchDirectory']
export type ManagementSite = keyof BusinessComponents['schemas']['WorkbenchLinks']
// 目录通过运行时校验后才交给表格；每行必须有稳定且唯一的 key。
export type WorkbenchService = BusinessComponents['schemas']['WorkbenchService'] & { key: string }
export type WorkbenchDirectory = Omit<DirectoryResponse, 'services'> & {
  services: WorkbenchService[]
}

function readData<T>(result: ApiResult<T>, valid: (data: T) => boolean, fallback: string): T {
  if (result?.code !== 0) {
    throw new ApiError(result?.message || fallback, result?.traceId ?? undefined)
  }
  if (!result.data || !valid(result.data)) {
    throw new ApiError(fallback, result.traceId ?? undefined)
  }
  return result.data
}

const readOptions = (signal?: AbortSignal) => ({ signal, headers: { 'Cache-Control': 'no-cache' } })

export async function getRuntimeConnections(signal?: AbortSignal) {
  const { data } = await apiClient.get<ApiResult<RuntimeConnectionsOverview>>(
    '/api/v1/dashboard/connections',
    readOptions(signal),
  )
  return readData(
    data,
    (value) =>
      Array.isArray(value.items) &&
      value.items.every(
        (item) =>
          item && typeof item === 'object' && (item.id == null || typeof item.id === 'string'),
      ),
    '接口未返回有效连接状态',
  )
}

export async function getWorkbenchServices(signal?: AbortSignal): Promise<WorkbenchDirectory> {
  const { data } = await apiClient.get<
    BusinessComponents['schemas']['ApiResultWorkbenchDirectory']
  >('/api/v1/business/nari-logistics/workbench/services', readOptions(signal))
  const directory = readData(data, (value) => Array.isArray(value.services), '服务目录格式无效')
  const { services } = directory
  if (
    !services ||
    !services.every(
      (service): service is WorkbenchService =>
        typeof service?.key === 'string' &&
        !!service.key.trim() &&
        (service.connectionId == null || typeof service.connectionId === 'string'),
    ) ||
    new Set(services.map((service) => service.key)).size !== services.length
  ) {
    throw new ApiError('服务目录格式无效', data.traceId ?? undefined)
  }
  return { ...directory, services }
}

function readOverview(result: ApiResult<DashboardOverview>) {
  return readData(
    result,
    (value) =>
      Array.isArray(value.alerts) && value.alerts.every((alert) => typeof alert === 'string'),
    '接口未返回有效系统提醒',
  )
}

export async function getDashboardOverview(signal?: AbortSignal) {
  const { data } = await apiClient.get<ApiResult<DashboardOverview>>(
    '/api/v1/dashboard/overview',
    readOptions(signal),
  )
  return readOverview(data)
}

export async function refreshDashboardOverview(signal?: AbortSignal) {
  const { data } = await apiClient.post<ApiResult<DashboardOverview>>(
    '/api/v1/dashboard/refresh',
    undefined,
    { signal },
  )
  return readOverview(data)
}
