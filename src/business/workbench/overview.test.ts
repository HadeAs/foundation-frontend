import { expect, it } from 'vitest'
import {
  createDraft,
  isVisible,
  mergeServices,
  parseOverview,
  serializeDraft,
  TRANSPORT_ID,
} from './overview'

const services = mergeServices(
  {
    services: [
      { key: 'mysql', connectionId: 'foundation.mysql', name: 'MySQL' },
      { key: 'transport', connectionId: TRANSPORT_ID, name: '运输任务' },
      { key: 'mes', connectionId: 'mes', name: 'MES' },
      { key: 'manual', name: '人工核查' },
    ],
  },
  [],
)

it('缺省规则、显式取值与恢复默认不会生成空行或覆盖原始服务标识', () => {
  const empty = parseOverview('{}')
  const draft = createDraft(services, empty)
  expect(services.map((service) => isVisible(service, empty, false))).toEqual([
    false,
    false,
    true,
    true,
  ])
  expect(services.map((service) => isVisible(service, empty, true))).toEqual([
    true,
    false,
    true,
    true,
  ])
  expect(serializeDraft(draft, empty)).toEqual({ value: '{}' })
  draft[0]!.visibility = 'hide'
  draft[1]!.visibility = 'show'
  draft[2]!.alias = ' MES '
  draft[2]!.sort = '0'
  draft[2]!.summary = false
  const saved = serializeDraft(draft, empty)
  expect(JSON.parse(saved.value!)).toEqual({
    'foundation.mysql': { visible: false },
    [TRANSPORT_ID]: { visible: true },
    mes: { sort: 0, summary: false },
  })
  const settings = parseOverview(saved.value)
  expect(services.map((service) => isVisible(service, settings, true))).toEqual([
    false,
    true,
    true,
    true,
  ])
  const restored = createDraft(services, settings)
  restored[2]!.sort = ''
  restored[2]!.summary = true
  expect(JSON.parse(serializeDraft(restored, settings).value!)).not.toHaveProperty('mes')
})

it('名称去空格后允许 24 个字符，禁止控制字符；排序只接受 0 至 9999 整数', () => {
  const rows = createDraft(services, new Map())
  const row = rows[0]!
  for (const value of ['测'.repeat(25), '异常\u0000连接', '名称\t']) {
    row.alias = value
    expect(serializeDraft(rows, new Map()).error).toContain('显示名称')
  }
  row.alias = '  ' + '测'.repeat(24) + '  '
  for (const value of ['0.5', '-1', '1e3', '10000', 'NaN']) {
    row.sort = value
    expect(serializeDraft(rows, new Map()).error).toContain('排序')
  }
  row.sort = '9999'
  expect(JSON.parse(serializeDraft(rows, new Map()).value!)).toEqual({
    'foundation.mysql': { name: '测'.repeat(24), sort: 9999 },
  })
})

it('历史项也计入序列化长度，1000 字符可以保存，超出禁止提交', () => {
  const base = JSON.stringify({ id: { sort: 0 } })
  const value = base.replace('id', 'x'.repeat(1002 - base.length))
  expect(serializeDraft([], parseOverview(value)).value).toHaveLength(1000)
  expect(serializeDraft([], parseOverview(value.replace('x', 'xx'))).error).toContain('1000')
})
