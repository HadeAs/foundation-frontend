import type { components } from '@/types/api'

import { apiClient, type ApiResult, requireVersion, unwrapResult } from './http'

export type SysMenu = components['schemas']['SysMenu']
export type MenuRequest = components['schemas']['MenuRequest']
export type MenuUpdateRequest = components['schemas']['MenuUpdateRequest']

export async function listMenus(keyword?: string) {
  return unwrapResult(
    await apiClient.get<ApiResult<SysMenu[]>>('/api/v1/system/menus', {
      params: { keyword: keyword?.trim() || undefined },
    }),
  )
}

export async function createMenu(request: MenuRequest) {
  return unwrapResult(await apiClient.post<ApiResult<SysMenu>>('/api/v1/system/menus', request))
}

export async function updateMenu(
  menuId: number,
  request: Omit<MenuUpdateRequest, 'version'>,
  version: number | undefined,
) {
  return unwrapResult(
    await apiClient.put<ApiResult<SysMenu>>(`/api/v1/system/menus/${menuId}`, {
      ...request,
      version: requireVersion(version),
    } satisfies MenuUpdateRequest),
  )
}

export function deleteMenu(menuId: number, version: number | undefined) {
  return apiClient.delete(`/api/v1/system/menus/${menuId}`, {
    params: { version: requireVersion(version) },
  })
}
