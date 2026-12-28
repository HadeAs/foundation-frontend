import type { SessionUser } from '@/auth/session'
import type { SysMenu } from '@/router/dynamic'

export function menuFixture(values: Partial<SysMenu> = {}): SysMenu {
  return {
    menuId: 1,
    parentId: 0,
    menuName: '测试菜单',
    menuType: 'MENU',
    terminalType: 'PC',
    path: null,
    component: null,
    externalUrl: null,
    icon: null,
    permission: null,
    remark: null,
    sortNo: 0,
    visible: true,
    status: 1,
    version: 1,
    createdTime: null,
    updatedTime: null,
    ...values,
  }
}

export function sessionFixture(menus: SysMenu[]): SessionUser {
  return { userId: 1, username: 'admin', realName: '管理员', permissions: [], roles: [], menus }
}
