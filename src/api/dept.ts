import type { components } from '@/types/api'

import { apiClient, type ApiResult, requireVersion, unwrapResult } from './http'

export type SysDept = components['schemas']['SysDept']
export type DeptRequest = components['schemas']['DeptRequest']
export type DeptUpdateRequest = components['schemas']['DeptUpdateRequest']

export async function listDeptTree(keyword?: string) {
  return unwrapResult(
    await apiClient.get<ApiResult<SysDept[]>>('/api/v1/system/depts/tree', {
      params: { keyword: keyword?.trim() || undefined },
    }),
  )
}

export async function getDept(deptId: number) {
  return unwrapResult(await apiClient.get<ApiResult<SysDept>>(`/api/v1/system/depts/${deptId}`))
}

export async function createDept(request: DeptRequest) {
  return unwrapResult(await apiClient.post<ApiResult<SysDept>>('/api/v1/system/depts', request))
}

export async function updateDept(
  deptId: number,
  request: Omit<DeptUpdateRequest, 'version'>,
  version: number | undefined,
) {
  return unwrapResult(
    await apiClient.put<ApiResult<SysDept>>(`/api/v1/system/depts/${deptId}`, {
      ...request,
      version: requireVersion(version),
    } satisfies DeptUpdateRequest),
  )
}

export function deleteDept(deptId: number, version: number | undefined) {
  return apiClient.delete(`/api/v1/system/depts/${deptId}`, {
    params: { version: requireVersion(version) },
  })
}
