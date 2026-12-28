import { expect, it } from 'vitest'
import { normalizeRoot, parseLinks, serializeLinks } from './links'

it('仅接受管理根地址，端口有界，不让 URL 自动修复路径、主机或凭据', () => {
  expect(normalizeRoot('http://10.1.2.3:1')).toBe('http://10.1.2.3:1/')
  expect(normalizeRoot('https://OPS.example:65535/')).toBe('https://ops.example:65535/')
  for (const invalid of [
    '',
    null,
    1,
    'https://-ops',
    'http://a..b',
    'http://ops:0',
    'http://ops:65536',
    'http://999.0.0.1',
    'https://127.1',
    'http://[::1]',
    'https://0x7f000001',
    'https://ops/..',
    'https://ops#',
    'http://ops?',
    'https://ops@other',
    'ftp://host/',
    'https://ops\\',
    'https://ops/\n',
    'http://a b/',
  ])
    expect(normalizeRoot(invalid)).toBeUndefined()
})

it('不接受双重序列化、额外字段、错误类型、空串或超长配置', () => {
  for (const invalid of [
    '{}'.padEnd(1001),
    JSON.stringify('{}'),
    '[]',
    'null',
    '{}{}',
    '{"other":null}',
    '{"edgeService":""}',
    '{"portainer":true}',
    '{"__proto__":null}',
  ])
    expect(() => parseLinks(invalid)).toThrow()
  const mixed = '{"portainer":"https://ops.example","edgeService":null}'
  expect(serializeLinks(parseLinks(mixed))).toEqual({ value: mixed })
})
