<script setup lang="ts">
import { ExclamationCircleFilled, LoadingOutlined } from '@ant-design/icons-vue'
import { Modal as AModal } from 'ant-design-vue'
import { computed, onDeactivated, onMounted, onUnmounted, ref, watch } from 'vue'

import type { DashboardOverview } from '@/api/dashboard'
import { time } from './runtime-connections'

const props = defineProps<{ overview?: DashboardOverview; error: string }>()
const alerts = computed(() => [...new Set(props.overview?.alerts ?? [])])
const stale = computed(() => props.overview && (props.overview.snapshotStale || !!props.error))
const count = computed(() =>
  !props.overview || (stale.value && !alerts.value.length) ? '—' : alerts.value.length,
)
const page = ref(1)
const pageSize = ref(2)
const pages = computed(() => Math.max(1, Math.ceil(alerts.value.length / pageSize.value)))
const visible = computed(() =>
  alerts.value.slice((page.value - 1) * pageSize.value, page.value * pageSize.value),
)
const body = ref<HTMLElement>()
const fullText = ref('')
let observer: ResizeObserver | undefined

watch(pages, (n) => {
  page.value = Math.min(page.value, n)
})
onMounted(() => {
  if (!body.value) return
  observer = new ResizeObserver(([entry]) => {
    if (entry.contentRect.height > 0) {
      pageSize.value = Math.max(1, Math.floor((entry.contentRect.height - 32) / 100))
    }
  })
  observer.observe(body.value)
})
onDeactivated(() => {
  fullText.value = ''
})
onUnmounted(() => observer?.disconnect())
</script>

<template>
  <section aria-label="系统提醒">
    <header>
      <div>
        <h2>系统提醒</h2>
        <small>需要关注的运行信息</small>
      </div>
      <span class="count">{{ count }}</span>
    </header>
    <div v-if="error" class="error" role="alert">{{ error }}</div>
    <div class="snapshot" v-if="overview">
      <span v-if="stale">快照已过期 · </span>分析时间 {{ time(overview.snapshotTime) }}
    </div>
    <div ref="body" class="feed">
      <div class="messages" aria-live="polite">
        <template v-if="visible.length">
          <div v-for="message in visible" :key="message" class="note">
            <ExclamationCircleFilled />
            <span>{{ message }}</span>
            <button
              v-if="message.length > 30 || message.includes('\n')"
              @click="fullText = message"
            >
              全文
            </button>
          </div>
        </template>
        <div v-else-if="!overview && !error" class="empty">
          <LoadingOutlined /> 正在读取系统提醒
        </div>
        <div v-else-if="count === '—'" class="empty">系统快照暂不可用，请稍后刷新。</div>
        <div v-else class="empty">暂无需要关注的运行信息</div>
      </div>
      <div v-if="pages > 1" class="pages">
        <button :disabled="page === 1" @click="page--">上一页</button>
        {{ page }} / {{ pages }}
        <button :disabled="page === pages" @click="page++">下一页</button>
      </div>
    </div>
    <a-modal v-if="fullText" open title="系统提醒" :footer="null" centered @cancel="fullText = ''">
      <div class="full-text">{{ fullText }}</div>
    </a-modal>
  </section>
</template>

<style scoped>
section,
.feed,
.messages {
  display: flex;
  flex-direction: column;
  min-height: 0;
}
header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--shell-border);
}
.count {
  padding: 2px 10px;
  color: var(--caution);
  background: color-mix(in srgb, #ffdd66 14%, var(--shell-panel));
  border: 1px solid #ffd679;
  border-radius: 6px;
}
.snapshot,
.error {
  margin-top: 7px;
  font-size: 12px;
  color: var(--secondary);
  overflow-wrap: anywhere;
}
.snapshot span {
  color: var(--caution);
}
.error {
  color: var(--danger);
}
.feed,
.messages {
  flex: 1;
}
.note {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  background: var(--shell-hover);
  color: color-mix(in srgb, var(--shell-ink) 28%, var(--secondary));
  margin-top: 10px;
  padding: 10px;
  line-height: 1.6;
  min-height: 0;
}
.note .anticon {
  color: #df9729;
  margin-top: 3px;
}
.note span:not(.anticon) {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  overflow-wrap: anywhere;
  max-height: 100%;
}
.empty {
  padding-block: 20px;
  color: var(--secondary);
}
.pages {
  text-align: right;
  font-size: 12px;
}
button {
  font-size: 13px;
  cursor: pointer;
  color: var(--accent);
  border: 0;
  background: none;
  padding: 4px 6px;
  white-space: nowrap;
}
button:disabled {
  color: var(--secondary);
  opacity: 0.65;
  cursor: default;
}
.note button {
  margin-left: auto;
  padding: 0;
}
.full-text {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
</style>
