import type { RuntimeConnection, WorkbenchDirectory, WorkbenchService } from '@/api/dashboard'

export const TRANSPORT_ID = 'nari.riot.transport'
export const CALLBACKS_ID = 'nari.riot.callbacks'

interface ServiceOverride {
  visible?: boolean
  name?: string
  sort?: number
  summary?: boolean
}

export type OverviewSettings = Map<string, ServiceOverride>

// 首页和配置页共用同一份原始服务清单；这里不按可见性过滤，也不按状态重排编辑行。
export function mergeServices(
  directory: WorkbenchDirectory | undefined,
  items: RuntimeConnection[],
) {
  const probes = new Map(items.filter((item) => item.id).map((item) => [item.id, item]))
  const seen = new Set<string>()
  function merge(service: WorkbenchService, item?: RuntimeConnection) {
    const id = item?.id || service.connectionId || ''
    const foundation = item?.group === 'FOUNDATION' || id.startsWith('foundation.')
    return {
      key: service.key,
      service,
      item,
      id,
      foundation,
      name: service.name || (id === CALLBACKS_ID ? '斯坦德回调核查' : item?.name) || id || '—',
      manual: !id && !item,
    }
  }

  const rows = []
  for (const service of directory?.services ?? []) {
    const id = service.connectionId
    if (id && seen.has(id)) continue
    if (id) seen.add(id)
    rows.push(merge(service, id ? probes.get(id) : undefined))
  }
  for (const [index, item] of items.entries()) {
    if (item.id && seen.has(item.id)) continue
    if (item.id) seen.add(item.id)
    rows.push(merge({ key: 'probe:' + (item.id || '#' + index), connectionId: item.id }, item))
  }
  return rows
}

type Service = ReturnType<typeof mergeServices>[number]
type Visibility = 'auto' | 'show' | 'hide'
export type DraftRow = Pick<Service, 'key' | 'id' | 'name' | 'foundation'> & {
  visibility: Visibility
  alias: string
  sort: string
  summary: boolean
}

// 缺省值为 undefined 时，仅由工作台临时开关决定，不写回全局参数。
function defaultVisibility(service: Pick<Service, 'foundation' | 'id'>) {
  return service.foundation ? undefined : service.id !== TRANSPORT_ID
}

export function isVisible(service: Service, settings: OverviewSettings, showFoundation: boolean) {
  return settings.get(service.id)?.visible ?? defaultVisibility(service) ?? showFoundation
}

function validName(name: string) {
  return !/\p{Cc}/u.test(name) && [...name.trim()].length <= 24
}

function validSort(sort: number) {
  return Number.isInteger(sort) && sort >= 0 && sort <= 9999
}

function isObject(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value)
}

// 格式错误时拒绝整份配置，防止编辑后覆盖无法识别的历史设置。
export function parseOverview(value: unknown): OverviewSettings {
  if (typeof value !== 'string') throw new Error('缺少运行概览配置')
  const data: unknown = JSON.parse(value)
  if (!isObject(data)) throw new Error('运行概览配置格式错误')
  const settings: OverviewSettings = new Map()
  for (const [id, entry] of Object.entries(data)) {
    if (!id.trim() || !isObject(entry)) throw new Error('服务配置格式错误')
    const cfg: ServiceOverride = {}
    for (const [field, v] of Object.entries(entry)) {
      if ((field === 'visible' || field === 'summary') && typeof v === 'boolean') cfg[field] = v
      else if (field === 'sort' && typeof v === 'number' && validSort(v)) cfg.sort = v
      else if (field === 'name' && typeof v === 'string' && validName(v)) {
        if (v.trim()) cfg.name = v.trim()
      } else throw new Error('服务配置字段无效')
    }
    if (Object.keys(cfg).length) settings.set(id, cfg)
  }
  return settings
}

export function createDraft(services: Service[], settings: OverviewSettings): DraftRow[] {
  return services.map(({ key, id, name, foundation }) => {
    const cfg = settings.get(id)
    const visible = cfg?.visible ?? defaultVisibility({ id, foundation })
    return {
      key,
      id,
      name,
      foundation,
      visibility: visible === undefined ? 'auto' : visible ? 'show' : 'hide',
      alias: cfg?.name ?? '',
      sort: cfg?.sort?.toString() ?? '',
      summary: cfg?.summary ?? true,
    }
  })
}

export function serializeDraft(rows: DraftRow[], previous: OverviewSettings) {
  const next = new Map(previous)
  for (const row of rows) {
    if (!row.id) continue
    if (!validName(row.alias))
      return { error: row.name + '：显示名称最多 24 个字符，不能含控制字符' }
    const name = row.alias.trim()
    const sort = row.sort.trim()
    if (sort && (!/^\d+$/.test(sort) || !validSort(Number(sort)))) {
      return { error: row.name + '：排序须为 0～9999 的整数' }
    }
    const cfg: ServiceOverride = {}
    const visible = row.visibility === 'show'
    if (row.visibility !== 'auto' && visible !== defaultVisibility(row)) {
      cfg.visible = visible
    }
    if (name && name !== row.name) cfg.name = name
    if (sort) cfg.sort = Number(sort)
    if (!row.summary) cfg.summary = false
    if (Object.keys(cfg).length) next.set(row.id, cfg)
    else next.delete(row.id)
  }
  const value = JSON.stringify(Object.fromEntries(next))
  if (value.length > 1000) return { error: '配置超过 1000 个字符，请减少自定义设置' }
  return { value }
}
