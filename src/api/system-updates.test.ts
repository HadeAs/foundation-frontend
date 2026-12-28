import { afterEach, expect, it, vi } from 'vitest'

import { updateCodeRule } from './code-rule'
import { updateConfig } from './config'
import { updateDept } from './dept'
import { updateDictItem, updateDictType } from './dict'
import { apiClient } from './http'
import { updateJob } from './job'
import { updateMenu } from './menu'
import { updateRole } from './role'
import { updateUser } from './user'

afterEach(() => vi.restoreAllMocks())

function updateCase<T>(
  resource: string,
  update: (id: number, request: T, version: number | undefined) => Promise<unknown>,
  fields: T,
) {
  return { resource, fields, save: (version?: number) => update(42, fields, version) }
}

it.each([
  updateCase('users', updateUser, { username: 'planner', realName: '计划员' }),
  updateCase('roles', updateRole, { roleCode: 'planner', roleName: '计划员' }),
  updateCase('menus', updateMenu, { menuName: '计划查询', menuType: 'MENU' }),
  updateCase('depts', updateDept, { deptCode: 'workshop', deptName: '车间' }),
  updateCase('configs', updateConfig, { configKey: 'test.key', configValue: 'abc' }),
  updateCase('code-rules', updateCodeRule, { ruleName: '生产计划号' }),
  updateCase('dicts/types', updateDictType, { dictCode: 'status', dictName: '状态' }),
  updateCase('dicts/items', updateDictItem, {
    dictCode: 'status',
    itemLabel: '启用',
    itemValue: '1',
  }),
  updateCase('jobs', updateJob, {
    jobName: '巡检',
    scheduleType: 'CRON',
    cronExpression: '0 * * * * ?',
    logPolicy: 'ALL',
    concurrencyPolicy: 'FORBID',
    failureStrategy: 'FAIL_AND_RECORD',
  }),
])(
  '$resource 仅提交编辑字段和当前版本，版本为 0 有效，缺失时禁止请求',
  async ({ resource, fields, save }) => {
    const put = vi.spyOn(apiClient, 'put').mockResolvedValue({ data: { data: {} } })
    await save(0)
    expect(put).toHaveBeenCalledWith(`/api/v1/system/${resource}/42`, { ...fields, version: 0 })
    await expect(save()).rejects.toThrow('数据版本缺失')
    expect(put).toHaveBeenCalledTimes(1)
  },
)
