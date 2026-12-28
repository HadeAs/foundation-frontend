import type { RuntimeConnection, WorkbenchDirectory, WorkbenchService } from '@/api/dashboard'
import { formatDateTime } from '@/utils/date'

export const connectionStates = {
  DOWN: { label: '异常', color: 'error', rank: 0 },
  WARN: { label: '预警', color: 'warning', rank: 1 },
  UNKNOWN: { label: '待核实', color: 'warning', rank: 2 },
  UP: { label: '正常', color: 'success', rank: 3 },
  DISABLED: { label: '已停用', color: 'idle', rank: 4 },
  UNCONFIGURED: { label: '未配置', color: 'idle', rank: 5 },
} as const

export function time(value?: string | null, short = false) {
  if (!value || !Number.isFinite(Date.parse(value))) return '—'
  return formatDateTime(value).slice(short ? 11 : 0)
}

export function connectionState(item: RuntimeConnection, serverNow: number, failed: boolean) {
  if (item.status === 'DISABLED' || item.status === 'UNCONFIGURED') {
    return { ...connectionStates[item.status], reason: '' }
  }
  if (failed) return { ...connectionStates.UNKNOWN, reason: '查询失败，显示上次记录' }
  const checkedAt = Date.parse(item.checkedAt || '')
  if (!Number.isFinite(checkedAt)) {
    return { ...connectionStates.UNKNOWN, reason: '尚无有效检测时间' }
  }
  const ttl = item.staleAfterSeconds
  if (!Number.isFinite(serverNow) || ttl == null || !Number.isFinite(ttl) || ttl <= 0) {
    return { ...connectionStates.UNKNOWN, reason: '缺少有效快照时间或有效期' }
  }
  if (serverNow - checkedAt >= ttl * 1000) {
    return { ...connectionStates.UNKNOWN, reason: '检测结果已过期' }
  }
  const status =
    item.status && Object.hasOwn(connectionStates, item.status) ? item.status : 'UNKNOWN'
  return { ...connectionStates[status], reason: '' }
}

export function buildRows(
  directory: WorkbenchDirectory | undefined,
  items: RuntimeConnection[],
  serverNow: number,
  failed: boolean,
) {
  const probes = new Map(items.filter((item) => item.id).map((item) => [item.id, item]))
  const seen = new Set<string>()
  const groups = { FOUNDATION: '基础服务', INTEGRATION: '外部系统' }
  function row(service: WorkbenchService, item?: RuntimeConnection) {
    const manual = !service.connectionId && !item
    const id = service.connectionId || item?.id || ''
    const group =
      item?.group ||
      (id.startsWith('foundation.')
        ? 'FOUNDATION'
        : id.startsWith('nari.')
          ? 'INTEGRATION'
          : undefined)
    const display = manual
      ? { label: '待核查', color: 'idle', rank: 6, reason: '仅展示配置，需核对已有业务记录。' }
      : item
        ? connectionState(item, serverNow, failed)
        : { ...connectionStates.UNKNOWN, reason: '尚未取得该服务的检测结果' }
    return {
      key: service.key,
      service,
      item,
      manual,
      display,
      name: service.name || item?.name || id || '—',
      group: manual ? '人工核查' : group ? groups[group] : '未分组',
      groupIndex: manual ? 3 : group === 'FOUNDATION' ? 0 : group === 'INTEGRATION' ? 1 : 2,
    }
  }

  const rows = []
  for (const service of directory?.services || []) {
    const id = service.connectionId
    if (id && seen.has(id)) continue
    if (id) seen.add(id)
    rows.push(row(service, id ? probes.get(id) : undefined))
  }
  for (const [index, item] of items.entries()) {
    if (item.id && seen.has(item.id)) continue
    if (item.id) seen.add(item.id)
    rows.push(row({ key: 'probe:' + (item.id || '#' + index), connectionId: item.id }, item))
  }
  return rows.sort((a, b) => a.display.rank - b.display.rank || a.groupIndex - b.groupIndex)
}

export type ServiceRow = ReturnType<typeof buildRows>[number]

export function connectionSummary(rows: ServiceRow[]) {
  const active = rows.filter(
    (row) => !row.manual && row.item?.status !== 'DISABLED' && row.item?.status !== 'UNCONFIGURED',
  )
  if (!active.length) return { label: '暂无有效监测', color: 'idle' }
  const warnings = [connectionStates.DOWN, connectionStates.WARN, connectionStates.UNKNOWN]
    .map((state) => ({
      ...state,
      count: active.filter((row) => row.display.rank === state.rank).length,
    }))
    .filter((state) => state.count)
  if (warnings.length) {
    return {
      label: warnings
        .map((state) => state.count + (warnings.length === 1 ? ' 项连接' : ' 项') + state.label)
        .join(' · '),
      color: warnings[0].color,
    }
  }
  return { label: active.length + ' 项连接正常', color: 'success' }
}
