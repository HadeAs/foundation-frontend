import type { ManagementSite, WorkbenchDirectory } from '@/api/dashboard'
import type { SessionUser } from '@/auth/session'
import { normalizeRoot, platforms } from '@/business/workbench/links'

function homepage(raw?: string | null) {
  if (typeof raw !== 'string' || !/^https?:\/\/(?:[\w.-]+|\[[\da-f:]+\])(?::\d+)?\/?$/i.test(raw))
    return
  try {
    return new URL(raw).href
  } catch {
    return
  }
}

export function displayAddress(address?: string) {
  if (typeof address !== 'string' || !homepage('http://' + address) || address.includes('/'))
    return '未配置'
  return address
}

export function managementLinks(links: WorkbenchDirectory['links'], user?: SessionUser | null) {
  const roles = user?.roles
  const permissions = user?.permissions
  if (
    !Array.isArray(roles) ||
    !Array.isArray(permissions) ||
    !roles.some((role) => role?.roleCode === 'admin' && role.status === 1)
  )
    return []
  const grants = new Set(permissions)
  return platforms
    .filter(({ key }) => grants.has('nari:workbench:' + key))
    .map((site) => ({ ...site, href: normalizeRoot(links?.[site.key]) }))
}

export type ManagementLink = ReturnType<typeof managementLinks>[number] & { href: string }
export function verificationPath(key: ManagementSite) {
  return key === 'edgeService'
    ? 'EdgeService → MQTT 客户端列表'
    : 'Portainer → Containers → foundation-nari-prod-backend → Logs'
}
