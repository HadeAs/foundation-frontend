import type { components } from '@/types/api'

import { apiClient, ApiError, type ApiResult, requireVersion, unwrapResult } from './http'
import { isManagedJdbcKey, MANAGED_JDBC_MESSAGE } from './jdbc-config'
import { isLinksKey, isOverviewKey } from './workbench-config'

export type SysConfig = components['schemas']['SysConfig']
export type ConfigRequest = components['schemas']['ConfigRequest']
export type ConfigUpdateRequest = components['schemas']['ConfigUpdateRequest']
export type ConfigPage = components['schemas']['PageResultSysConfig']

export function managedConfigMessage(key?: string) {
  if (isManagedJdbcKey(key)) return MANAGED_JDBC_MESSAGE
  if (isOverviewKey(key)) return '请通过“运行概览配置”维护该参数'
  if (isLinksKey(key)) return '请通过“运维快捷入口配置”维护该参数'
}

function assertOrdinaryKey(key: string) {
  const reason = managedConfigMessage(key)
  if (reason) throw new ApiError(reason)
}

export async function pageConfigs(
  page: number,
  size: number,
  keyword?: string,
  group?: string,
  scope?: string,
) {
  return unwrapResult(
    await apiClient.get<ApiResult<ConfigPage>>('/api/v1/system/configs', {
      params: {
        page,
        size,
        keyword: keyword?.trim() || undefined,
        group: group?.trim() || undefined,
        scope: scope || undefined,
      },
    }),
  )
}

export async function createConfig(request: ConfigRequest) {
  assertOrdinaryKey(request.configKey)
  return unwrapResult(await apiClient.post<ApiResult<SysConfig>>('/api/v1/system/configs', request))
}

export async function updateConfig(
  configId: number,
  request: Omit<ConfigUpdateRequest, 'version'>,
  version: number | undefined,
) {
  assertOrdinaryKey(request.configKey)
  return unwrapResult(
    await apiClient.put<ApiResult<SysConfig>>(`/api/v1/system/configs/${configId}`, {
      ...request,
      version: requireVersion(version),
    } satisfies ConfigUpdateRequest),
  )
}

export function deleteConfig(configId: number, version: number | undefined) {
  return apiClient.delete(`/api/v1/system/configs/${configId}`, {
    params: { version: requireVersion(version) },
  })
}

export function refreshConfigCache() {
  return apiClient.post('/api/v1/system/configs/refresh')
}
