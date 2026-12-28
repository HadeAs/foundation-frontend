import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { moveDictItem } from '@/views/system/dict/order'
import {
  batchDeleteDictItems,
  clearDictItemCache,
  listDictItems,
  refreshDictCache,
  saveDictItemOrder,
} from './dict'
import { apiClient } from './http'

afterEach(() => vi.restoreAllMocks())

describe('字典项缓存', () => {
  beforeEach(() => {
    clearDictItemCache()
  })

  it('复用同一字典请求，并在刷新缓存后重新获取', async () => {
    const get = vi.spyOn(apiClient, 'get').mockResolvedValue({
      data: { data: [{ label: '启用', value: 'ENABLED' }] },
    })
    vi.spyOn(apiClient, 'post').mockResolvedValue({ data: {} })

    await Promise.all([listDictItems('status'), listDictItems('status')])
    expect(get).toHaveBeenCalledTimes(1)

    await refreshDictCache()
    await listDictItems('status')
    expect(get).toHaveBeenCalledTimes(2)
  })
})

it('排序提交移动后的编号、排序值和原版本，批量删除仍只提交 id 和版本', async () => {
  const post = vi.spyOn(apiClient, 'post').mockResolvedValue({ data: { code: 0 } })
  const items = moveDictItem(
    [
      { dictItemId: 7, sortNo: 1, version: 0, itemLabel: '启用' },
      { dictItemId: 9, sortNo: 2, version: 3, itemLabel: '停用' },
    ],
    9,
    -1,
  )
  await saveDictItemOrder('status', items)
  expect(post).toHaveBeenCalledWith('/api/v1/system/dicts/items/sort', {
    dictCode: 'status',
    items: [
      { dictItemId: 9, sortNo: 10, version: 3 },
      { dictItemId: 7, sortNo: 20, version: 0 },
    ],
  })
  await batchDeleteDictItems([{ id: 9, version: 3 }])
  expect(post).toHaveBeenLastCalledWith('/api/v1/system/dicts/items/batch/delete', {
    items: [{ id: 9, version: 3 }],
  })
})

it('排序数据不完整时不提交部分结果', async () => {
  const post = vi.spyOn(apiClient, 'post').mockResolvedValue({})
  const row = { dictItemId: 7, sortNo: 10, version: 1 }
  await expect(saveDictItemOrder('status', [])).rejects.toThrow('没有可保存')
  await expect(
    saveDictItemOrder('status', [row, { ...row, dictItemId: 9, version: NaN }]),
  ).rejects.toThrow('数据版本缺失')
  expect(post).not.toHaveBeenCalled()
})
