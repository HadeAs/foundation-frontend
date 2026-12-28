import type { ManagementSite, WorkbenchDirectory } from '@/api/dashboard'
import { isMenuForCurrentTerminal, type SysMenu } from '@/router/dynamic'

const platforms = [
  { key: 'portainer', name: 'Portainer', description: '容器管理与服务日志' },
  { key: 'edgeService', name: 'EdgeService', description: 'MQTT 客户端与设备连接' },
] as const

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

// 仅用于展示不可点击的状态；已配置但没有菜单权限的站点不参与占位。
export function unconfiguredSites(links: WorkbenchDirectory['links']) {
  return platforms.filter((site) => !homepage(links?.[site.key]))
}

export function managementLinks(links: WorkbenchDirectory['links'], menus: SysMenu[]) {
  const allowed = new Set(
    menus
      .filter(
        (menu) =>
          menu.menuType === 'MENU' &&
          menu.status === 1 &&
          menu.visible !== false &&
          isMenuForCurrentTerminal(menu),
      )
      .map((menu) => homepage(menu.externalUrl)),
  )
  return platforms.flatMap((platform) => {
    const href = homepage(links?.[platform.key])
    return href && allowed.has(href) ? [{ ...platform, href }] : []
  })
}

export type ManagementLink = ReturnType<typeof managementLinks>[number]
export function verificationPath(key: ManagementSite) {
  return key === 'edgeService'
    ? 'EdgeService → MQTT 客户端列表'
    : 'Portainer → Containers → foundation-nari-prod-backend → Logs'
}
