import type { ManagementSite } from '@/api/dashboard'

export const platforms = [
  { key: 'portainer', name: 'Portainer', description: '容器管理与服务日志' },
  { key: 'edgeService', name: 'EdgeService', description: 'MQTT 客户端与设备连接' },
] as const

// 先检查原文，避免 URL 解析器把路径、非标准 IPv4 等折叠成看似合法的根地址。
export function normalizeRoot(raw: unknown) {
  if (typeof raw !== 'string') return
  const match = /^https?:\/\/([a-z0-9.-]+)(?::(\d{1,5}))?\/?$/i.exec(raw)
  if (!match) return
  const [, host, port] = match
  if (port && (+port < 1 || +port > 65535)) return
  if (
    host.length > 253 ||
    host.split('.').some((label) => !/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label))
  )
    return
  try {
    const url = new URL(raw)
    if (url.hostname === host.toLowerCase()) return url.href
  } catch {
    return
  }
}

type LinkField = { mode: 'default' | 'custom' | 'disabled'; address: string }
export type LinkDraft = Record<ManagementSite, LinkField>

export function parseLinks(value: unknown): LinkDraft {
  if (typeof value !== 'string' || value.length > 1000) throw new Error('配置值无效')
  const settings = JSON.parse(value)
  if (
    !settings ||
    typeof settings !== 'object' ||
    Array.isArray(settings) ||
    Object.keys(settings).some((key) => !platforms.some((site) => site.key === key))
  ) {
    throw new Error('配置结构无效')
  }
  function field(key: ManagementSite): LinkField {
    if (!Object.hasOwn(settings, key)) return { mode: 'default', address: '' }
    const address = settings[key]
    if (address === null) return { mode: 'disabled', address: '' }
    if (!normalizeRoot(address)) throw new Error('管理地址无效')
    return { mode: 'custom', address }
  }
  return { portainer: field('portainer'), edgeService: field('edgeService') }
}

export function serializeLinks(draft: LinkDraft) {
  const settings: Partial<Record<ManagementSite, string | null>> = {}
  for (const { key, name } of platforms) {
    const { mode, address } = draft[key]
    if (mode === 'default') continue
    if (mode === 'custom' && !normalizeRoot(address)) {
      return { error: `请为 ${name} 填写有效的 HTTP(S) 根地址，仅支持域名或 IPv4，可带端口` }
    }
    settings[key] = mode === 'disabled' ? null : address
  }
  const value = JSON.stringify(settings)
  return value.length > 1000 ? { error: '配置内容不能超过 1000 个字符' } : { value }
}
