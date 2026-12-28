import { shallowRef, watch } from 'vue'
import { getWorkbenchServices, type WorkbenchDirectory } from '@/api/dashboard'

// 只分享保存后发起的这一次请求，不缓存跨会话的目录或地址。
const refresh = shallowRef<Promise<WorkbenchDirectory>>()

export function onDirectoryRefresh(consume: (request: Promise<WorkbenchDirectory>) => void) {
  watch(
    refresh,
    (request) => {
      if (request) consume(request)
    },
    { flush: 'sync' },
  )
}

export async function refreshWorkbenchDirectory() {
  const request = getWorkbenchServices()
  refresh.value = request
  try {
    await request
  } finally {
    if (refresh.value === request) refresh.value = undefined
  }
}
