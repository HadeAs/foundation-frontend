import type { components } from '@/types/api'

import {
  apiClient,
  ApiError,
  type ApiResult,
  requireVersion,
  type VersionedId,
  unwrapResult,
} from './http'

export type DictTypeRequest = components['schemas']['DictTypeRequest']
export type DictTypeUpdateRequest = components['schemas']['DictTypeUpdateRequest']
export type DictItemRequest = components['schemas']['DictItemRequest']
export type DictItemUpdateRequest = components['schemas']['DictItemUpdateRequest']
type DictItemSortRequest = components['schemas']['DictItemSortRequest']
export type SysDictType = components['schemas']['SysDictType']
export type SysDictItem = components['schemas']['SysDictItem']
export type DictDisableImpact = components['schemas']['DictDisableImpactResponse']
export type DictObjectUsage = components['schemas']['DictObjectUsageResponse']
export type DictImportResult = components['schemas']['DictImportResult']
export type SysDictChangeLog = components['schemas']['SysDictChangeLog']
export type DictItemResponse = components['schemas']['DictItemResponse']
export type DictTypePage = components['schemas']['PageResultSysDictType']
export type DictLogPage = components['schemas']['PageResultSysDictChangeLog']

const dictItemCache = new Map<string, Promise<DictItemResponse[]>>()

export function clearDictItemCache(dictCode?: string) {
  if (dictCode) dictItemCache.delete(dictCode)
  else dictItemCache.clear()
}

export async function pageDictTypes(
  page: number,
  size: number,
  keyword?: string,
  status?: number,
  scope?: string,
) {
  return unwrapResult(
    await apiClient.get<ApiResult<DictTypePage>>('/api/v1/system/dicts/types', {
      params: { page, size, keyword: keyword?.trim() || undefined, status, scope },
    }),
  )
}

export async function createDictType(request: DictTypeRequest) {
  const result = unwrapResult(
    await apiClient.post<ApiResult<SysDictType>>('/api/v1/system/dicts/types', request),
  )
  clearDictItemCache()
  return result
}

export async function updateDictType(
  dictTypeId: number,
  request: Omit<DictTypeUpdateRequest, 'version'>,
  version: number | undefined,
) {
  const result = unwrapResult(
    await apiClient.put<ApiResult<SysDictType>>(`/api/v1/system/dicts/types/${dictTypeId}`, {
      ...request,
      version: requireVersion(version),
    } satisfies DictTypeUpdateRequest),
  )
  clearDictItemCache()
  return result
}

export async function deleteDictType(dictTypeId: number, version: number | undefined) {
  const result = await apiClient.delete(`/api/v1/system/dicts/types/${dictTypeId}`, {
    params: { version: requireVersion(version) },
  })
  clearDictItemCache()
  return result
}

export async function batchDeleteDictTypes(items: VersionedId[]) {
  const result = await apiClient.post('/api/v1/system/dicts/types/batch/delete', { items })
  clearDictItemCache()
  return result
}

export async function getDictDisableImpact(dictTypeId: number) {
  return unwrapResult(
    await apiClient.get<ApiResult<DictDisableImpact>>(
      `/api/v1/system/dicts/types/${dictTypeId}/disable-impact`,
    ),
  )
}

export async function listDictObjectUsages(dictTypeId: number) {
  return unwrapResult(
    await apiClient.get<ApiResult<DictObjectUsage[]>>(
      `/api/v1/system/dicts/types/${dictTypeId}/object-usages`,
    ),
  )
}

export async function listManagedDictItems(dictCode: string) {
  return unwrapResult(
    await apiClient.get<ApiResult<SysDictItem[]>>('/api/v1/system/dicts/items/manage', {
      params: { dictCode },
    }),
  )
}

export async function listDictItems(dictCode: string) {
  const cached = dictItemCache.get(dictCode)
  if (cached) return cached

  const request = apiClient
    .get<ApiResult<DictItemResponse[]>>(`/api/v1/system/dicts/${dictCode}/items`)
    .then(unwrapResult)
    .catch((error) => {
      dictItemCache.delete(dictCode)
      throw error
    })
  dictItemCache.set(dictCode, request)
  return request
}

export async function createDictItem(request: DictItemRequest) {
  const result = unwrapResult(
    await apiClient.post<ApiResult<SysDictItem>>('/api/v1/system/dicts/items', request),
  )
  clearDictItemCache()
  return result
}

export async function updateDictItem(
  dictItemId: number,
  request: Omit<DictItemUpdateRequest, 'version'>,
  version: number | undefined,
) {
  const result = unwrapResult(
    await apiClient.put<ApiResult<SysDictItem>>(`/api/v1/system/dicts/items/${dictItemId}`, {
      ...request,
      version: requireVersion(version),
    } satisfies DictItemUpdateRequest),
  )
  clearDictItemCache()
  return result
}

export async function deleteDictItem(dictItemId: number, version: number | undefined) {
  const result = await apiClient.delete(`/api/v1/system/dicts/items/${dictItemId}`, {
    params: { version: requireVersion(version) },
  })
  clearDictItemCache()
  return result
}

export async function saveDictItemOrder(dictCode: string, items: DictItemSortRequest['items']) {
  if (!items.length) throw new ApiError('没有可保存的字典项')
  const body: DictItemSortRequest = {
    dictCode,
    items: items.map(({ dictItemId, sortNo, version }) => {
      if (!Number.isInteger(dictItemId) || !Number.isInteger(sortNo)) {
        throw new ApiError('字典项编号或排序无效，请刷新后重试')
      }
      return { dictItemId, sortNo, version: requireVersion(version) }
    }),
  }
  const result = await apiClient.post('/api/v1/system/dicts/items/sort', body)
  clearDictItemCache(dictCode)
  return result
}

export async function batchDeleteDictItems(items: VersionedId[]) {
  const result = await apiClient.post('/api/v1/system/dicts/items/batch/delete', { items })
  clearDictItemCache()
  return result
}

export async function refreshDictCache() {
  const result = await apiClient.post('/api/v1/system/dicts/refresh')
  clearDictItemCache()
  return result
}

export function downloadDictTemplate() {
  return apiClient.get<Blob>('/api/v1/system/dicts/template', { responseType: 'blob' })
}

export function exportDict(dictCode?: string) {
  return apiClient.get<Blob>('/api/v1/system/dicts/export', {
    params: { dictCode },
    responseType: 'blob',
  })
}

export async function importDict(file: File, overwrite = true) {
  const data = new FormData()
  data.append('file', file)
  const result = unwrapResult(
    await apiClient.post<ApiResult<DictImportResult>>('/api/v1/system/dicts/import', data, {
      params: { overwrite },
    }),
  )
  clearDictItemCache()
  return result
}

export async function pageDictChangeLogs(page: number, size: number, dictCode?: string) {
  return unwrapResult(
    await apiClient.get<ApiResult<DictLogPage>>('/api/v1/system/dicts/logs', {
      params: { page, size, dictCode },
    }),
  )
}
