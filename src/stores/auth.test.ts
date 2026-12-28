import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import * as authApi from '@/api/auth'
import * as menuApi from '@/api/menu'
import { readStoredSession } from '@/auth/session'
import { menuFixture, sessionFixture } from '@/test/session-fixtures'

import { useAuthStore } from './auth'
import { useTabsStore } from './tabs'

vi.mock('@/api/auth')
vi.mock('@/api/menu')

describe('auth store', () => {
  beforeEach(() => {
    localStorage.clear()
    setActivePinia(createPinia())
    vi.clearAllMocks()
  })

  it('uses menus returned by the login endpoint', async () => {
    vi.mocked(authApi.login).mockResolvedValue({
      token: 'signed-token',
      expiresAt: '2026-12-28T09:00:00Z',
      refreshExpiresAt: '2026-12-28T10:00:00Z',
      ...sessionFixture([menuFixture({ menuId: 99, menuName: '登录响应菜单' })]),
    })

    const auth = useAuthStore()
    await auth.login({ username: 'admin', password: 'admin123' })

    expect(menuApi.listMenus).not.toHaveBeenCalled()
    expect(auth.user?.menus?.[0]?.menuId).toBe(99)
    expect(readStoredSession()?.user?.menus?.[0]?.menuId).toBe(99)
  })

  it('uses menus returned by the session endpoint when restoring', async () => {
    vi.mocked(authApi.getCurrentSession).mockResolvedValue(
      sessionFixture([menuFixture({ menuId: 7, menuName: '系统参数', path: 'config' })]),
    )

    const auth = useAuthStore()
    auth.token = 'signed-token'
    await auth.restore()

    expect(menuApi.listMenus).not.toHaveBeenCalled()
    expect(auth.user?.menus?.[0]?.menuId).toBe(7)
    expect(readStoredSession()?.user?.menus?.[0]?.menuId).toBe(7)
  })

  it('清除会话时同步清空标签页和内存登录状态', () => {
    const auth = useAuthStore()
    const tabs = useTabsStore()
    auth.token = 'signed-token'
    tabs.add({ path: '/system/user', title: '用户管理', routeName: 'user' })

    auth.clear()

    expect(auth.isAuthenticated).toBe(false)
    expect(auth.user).toBeNull()
    expect(tabs.items).toEqual([])
    expect(readStoredSession()).toBeNull()
  })
})
