import axios from 'axios'
import { computed, onActivated, onDeactivated, onMounted, onUnmounted, ref, shallowRef } from 'vue'

import {
  getDashboardOverview,
  getRuntimeConnections,
  getWorkbenchServices,
  refreshDashboardOverview,
  type DashboardOverview,
  type RuntimeConnectionsOverview,
  type WorkbenchDirectory,
} from '@/api/dashboard'
import { getErrorMessage } from '@/api/http'

export function useWorkbench() {
  const directory = shallowRef<WorkbenchDirectory>()
  const connections = shallowRef<RuntimeConnectionsOverview>()
  const overview = shallowRef<DashboardOverview>()
  const directoryError = ref('')
  const directoryDenied = ref(false)
  const connectionError = ref('')
  const overviewError = ref('')
  const directoryBusy = ref(false)
  const connectionBusy = ref(false)
  const overviewBusy = ref(false)
  const refreshing = ref(false)
  const busy = computed(
    () => directoryBusy.value || connectionBusy.value || overviewBusy.value || refreshing.value,
  )
  const expired = ref(false)
  const elapsed = ref(0)
  const serverNow = computed(() => Date.parse(connections.value?.generatedAt || '') + elapsed.value)

  let active = false
  let receivedAt = 0
  let controller: AbortController | undefined
  let pollTimer: ReturnType<typeof setTimeout> | undefined
  let clockTimer: ReturnType<typeof setInterval> | undefined

  function stop() {
    clearTimeout(pollTimer)
    clearInterval(clockTimer)
    controller?.abort()
    controller = undefined
    directoryBusy.value = connectionBusy.value = overviewBusy.value = refreshing.value = false
  }

  async function read<T>(
    signal: AbortSignal,
    request: (signal: AbortSignal) => Promise<T>,
    loading: typeof directoryBusy,
    error: typeof directoryError,
    apply: (value: T) => void,
  ) {
    if (signal.aborted || loading.value) return
    loading.value = true
    try {
      const value = await request(signal)
      if (signal.aborted) return
      apply(value)
      error.value = ''
    } catch (cause) {
      if (signal.aborted || axios.isCancel(cause)) return
      const status = axios.isAxiosError(cause) ? cause.response?.status : undefined
      if (status === 401) {
        expired.value = true
        directory.value = undefined
        stop()
        return
      }
      if (request === getWorkbenchServices) {
        directoryDenied.value = status === 403
        if (directoryDenied.value) directory.value = undefined
      }
      error.value = status === 403 ? '访问被拒绝，权限不足' : getErrorMessage(cause)
    } finally {
      if (!signal.aborted) loading.value = false
    }
  }

  async function poll(signal: AbortSignal) {
    await read(signal, getRuntimeConnections, connectionBusy, connectionError, (value) => {
      receivedAt = Date.now()
      elapsed.value = 0
      connections.value = value
    })
    if (signal.aborted) return
    const seconds = connections.value?.refreshAfterSeconds
    const interval = seconds && Number.isFinite(seconds) && seconds > 0 ? seconds : 15
    pollTimer = setTimeout(() => void load('poll'), interval * 1000)
  }

  async function load(mode: 'enter' | 'poll' | 'manual') {
    const signal = controller?.signal
    if (!signal || document.hidden || (mode === 'manual' && busy.value)) return
    clearTimeout(pollTimer)
    const manual = mode === 'manual'
    if (manual) refreshing.value = true
    // 各区独立提交结果，慢请求不阻塞下一轮连接查询。定时器不请求目录、不发 POST。
    await Promise.all([
      poll(signal),
      read(
        signal,
        manual ? refreshDashboardOverview : getDashboardOverview,
        overviewBusy,
        overviewError,
        (value) => {
          if (value.snapshotStale && overview.value) {
            overview.value = { ...overview.value, snapshotStale: true }
          } else {
            overview.value = value
          }
        },
      ),
      mode !== 'poll' &&
        read(signal, getWorkbenchServices, directoryBusy, directoryError, (value) => {
          directoryDenied.value = false
          directory.value = value
        }),
    ])
    if (manual && !signal.aborted) refreshing.value = false
  }

  function resume() {
    if (!active || document.hidden || expired.value || controller) return
    controller = new AbortController()
    const tick = () => {
      elapsed.value = Math.max(0, Date.now() - receivedAt)
    }
    tick()
    clockTimer = setInterval(tick, 1000)
    void load('enter')
  }

  function onVisibility() {
    if (document.hidden) stop()
    else resume()
  }

  function activate() {
    active = true
    resume()
  }
  function deactivate() {
    active = false
    stop()
  }

  onMounted(() => {
    document.addEventListener('visibilitychange', onVisibility)
    activate()
  })
  onActivated(activate)
  onDeactivated(deactivate)
  onUnmounted(() => {
    deactivate()
    document.removeEventListener('visibilitychange', onVisibility)
  })

  return {
    directory,
    connections,
    overview,
    serverNow,
    expired,
    directoryError,
    directoryDenied,
    connectionError,
    overviewError,
    busy,
    refreshing,
    refresh: () => load('manual'),
  }
}
