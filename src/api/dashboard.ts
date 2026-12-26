import type { components } from '@/types/api'

import { apiClient, ApiError, type ApiResult } from './http'

export type DashboardOverview = components['schemas']['DashboardOverview']
export type RuntimeConnection = components['schemas']['RuntimeConnectionStatus']
export type RuntimeConnectionsOverview = components['schemas']['RuntimeConnectionsOverview']

// 2026-12-25 PC 对接说明 §2；当前仓库 OpenAPI 尚未收录服务目录。
export type ManagementSite = 'portainer' | 'edgeService'
export interface WorkbenchService {
  key: string
  connectionId?: string
  name?: string
  address?: string
  protocol?: string
  purpose?: string
  verification?: string
  linkKey?: ManagementSite
}
export interface WorkbenchDirectory {
  services: WorkbenchService[]
  links?: Partial<Record<ManagementSite, string>>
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

export async function getWorkbenchServices(signal?: AbortSignal) {
  const { data } = await apiClient.get<ApiResult<WorkbenchDirectory>>(
    '/api/v1/business/nari-logistics/workbench/services',
    readOptions(signal),
  )
  return readData(
    data,
    (value) =>
      Array.isArray(value.services) &&
      value.services.every(
        (service) =>
          typeof service?.key === 'string' &&
          !!service.key.trim() &&
          (service.connectionId == null || typeof service.connectionId === 'string'),
      ) &&
      new Set(value.services.map((service) => service.key)).size === value.services.length,
    '服务目录格式无效',
  )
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
