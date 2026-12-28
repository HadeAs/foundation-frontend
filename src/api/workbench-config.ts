import { parseLinks } from '@/business/workbench/links'
import { parseOverview } from '@/business/workbench/overview'
import type { ConfigUpdateRequest, SysConfig } from './config'
import { apiClient, ApiError, type ApiResult, CONFLICT_MESSAGE, requireVersion } from './http'

const OVERVIEW_KEY = 'nari.workbench.overview'
const LINKS_KEY = 'nari.workbench.links'
const BASE = '/api/v1/system/configs'
type ConfigIdentity = Pick<SysConfig, 'configId' | 'version'>

export function isOverviewKey(key?: string) {
  return key?.trim().toLowerCase() === OVERVIEW_KEY
}

export function isLinksKey(key?: string) {
  return key?.trim().toLowerCase() === LINKS_KEY
}

function checkResult<T>(result: ApiResult<T>) {
  if (result?.code === 40900) throw new ApiError(CONFLICT_MESSAGE)
  if (result?.code !== 0) {
    throw new ApiError(result?.message || '工作台配置不可用', result?.traceId)
  }
  return result.data
}

function readSettings(value: unknown) {
  try {
    return parseOverview(value)
  } catch {
    throw new ApiError('运行概览配置缺失或格式无效，请联系管理员')
  }
}

const readOptions = (signal: AbortSignal) => ({ signal, headers: { 'Cache-Control': 'no-cache' } })

export async function getOverviewSettings(signal: AbortSignal) {
  const { data } = await apiClient.get<ApiResult<string | null>>(
    `${BASE}/value/${OVERVIEW_KEY}`,
    readOptions(signal),
  )
  return readSettings(checkResult(data))
}

async function readConfig(key: string, signal: AbortSignal) {
  const { data } = await apiClient.get<ApiResult<SysConfig>>(
    `${BASE}/key/${key}`,
    readOptions(signal),
  )
  const record = checkResult(data)
  if (
    !record ||
    record.configKey !== key ||
    !Number.isSafeInteger(record.configId) ||
    record.configId <= 0 ||
    !Number.isInteger(record.version) ||
    record.version < 0
  ) {
    throw new ApiError('工作台配置不可用，请核对参数及版本', data.traceId)
  }
  return record
}

export async function getOverviewConfig(signal: AbortSignal) {
  const record = await readConfig(OVERVIEW_KEY, signal)
  return {
    configId: record.configId,
    version: record.version,
    settings: readSettings(record.configValue),
  }
}

export async function getLinksConfig(signal: AbortSignal) {
  const { configId, version, configValue } = await readConfig(LINKS_KEY, signal)
  try {
    return { configId, version, settings: parseLinks(configValue) }
  } catch {
    throw new ApiError('运维快捷入口配置格式无效')
  }
}

async function saveConfig(configKey: string, record: ConfigIdentity, configValue: string) {
  const body: ConfigUpdateRequest = {
    configKey,
    configValue,
    version: requireVersion(record.version),
  }
  const { data } = await apiClient.put<ApiResult<SysConfig>>(`${BASE}/${record.configId}`, body)
  checkResult(data)
}

export function saveOverviewConfig(record: ConfigIdentity, configValue: string) {
  return saveConfig(OVERVIEW_KEY, record, configValue)
}

export function saveLinksConfig(record: ConfigIdentity, configValue: string) {
  return saveConfig(LINKS_KEY, record, configValue)
}
