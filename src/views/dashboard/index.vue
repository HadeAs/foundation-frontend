<script setup lang="ts">
import { ApiOutlined, CloudServerOutlined, ReloadOutlined } from '@ant-design/icons-vue'
import { Button as AButton } from 'ant-design-vue'
import { computed } from 'vue'

import { useAuthStore } from '@/stores/auth'
import RuntimeConnections from './RuntimeConnections.vue'
import SystemAlerts from './SystemAlerts.vue'
import { managementLinks } from './management-links'
import { buildRows, connectionSummary, time } from './runtime-connections'
import { useWorkbench } from './useWorkbench'

defineOptions({ name: 'DashboardView' })

const auth = useAuthStore()
const {
  directory,
  connections,
  overview,
  serverNow,
  expired,
  directoryError,
  connectionError,
  overviewError,
  busy,
  refreshing,
  refresh,
} = useWorkbench()

const links = computed(() => managementLinks(directory.value?.links, auth.user?.menus ?? []))
const rows = computed(() =>
  buildRows(
    directoryError.value ? undefined : directory.value,
    connections.value?.items ?? [],
    serverNow.value,
    Boolean(connectionError.value),
  ),
)
const summary = computed(() => {
  if (connectionError.value)
    return { label: connections.value ? '数据已过期' : '连接状态待核实', color: 'warning' }
  if (!connections.value) return { label: '正在读取连接', color: 'idle' }
  return connectionSummary(rows.value)
})
</script>

<template>
  <main class="workbench">
    <div v-if="expired" class="card session-error" role="alert">登录已过期，请重新登录</div>
    <template v-else>
      <header class="overview">
        <div>
          <h1>运行概览</h1>
          <span class="status" :class="summary.color">{{ summary.label }}</span>
        </div>
        <div>
          <span class="updated">上次成功更新 {{ time(connections?.generatedAt) }}</span>
          <a-button type="primary" :disabled="busy" :loading="refreshing" @click="refresh">
            <template #icon><ReloadOutlined /></template>刷新
          </a-button>
        </div>
      </header>
      <div class="layout">
        <RuntimeConnections
          class="card"
          :rows="rows"
          :links="links"
          :loading="!connections && !connectionError"
          :connection-error="connectionError"
          :directory-error="directoryError"
        />
        <aside :class="{ 'with-links': links.length }">
          <SystemAlerts class="card" :overview="overview" :error="overviewError" />
          <section v-if="links.length" class="card shortcuts" aria-label="运维快捷入口">
            <h2>运维快捷入口</h2>
            <a
              v-for="link in links"
              :key="link.key"
              :href="link.href"
              target="_blank"
              rel="noopener noreferrer"
              :class="link.key"
            >
              <CloudServerOutlined v-if="link.key === 'portainer'" /><ApiOutlined v-else />
              <span
                ><strong>{{ link.name }}</strong
                ><small>{{ link.description }}</small></span
              >
              <span class="external" aria-hidden="true">↗</span>
            </a>
          </section>
        </aside>
      </div>
    </template>
  </main>
</template>

<style scoped>
.workbench {
  --gap: clamp(10px, 1.7vh, 20px);
  --inset: clamp(12px, 1.25vw, 24px);
  --accent: #00796d;
  --secondary: #607879;
  --caution: #915b08;
  --danger: #b13222;
  display: grid;
  grid-template-rows: auto minmax(0, 1fr);
  gap: var(--gap);
  height: 100%;
  max-width: 1800px;
  margin: auto;
  padding: var(--gap) var(--inset);
  color: var(--shell-ink);
}
:global(html[data-theme='dark'] .workbench) {
  --accent: #63d7c5;
  --secondary: #a1b7b9;
  --caution: #ffc562;
  --danger: #ff9084;
}
.overview,
.overview > div,
.shortcuts a {
  display: flex;
  align-items: center;
  gap: 12px;
}
.overview {
  justify-content: space-between;
}
.overview :deep(.ant-btn-primary) {
  background: #00796d;
  height: 36px;
  border-radius: 6px;
  color: white;
}
.overview :deep(.ant-btn-primary:hover) {
  background: #04685e;
}
.overview :deep(.ant-btn-primary:disabled) {
  opacity: 0.65;
}
h1,
.workbench :deep(h2) {
  margin: 0;
  line-height: 1.4;
  font-weight: 600;
}
h1 {
  font-size: clamp(21px, 1.8vw, 29px);
}
.workbench :deep(h2) {
  font-size: 18px;
}
.updated,
.workbench :deep(small) {
  color: var(--secondary);
  font-size: 13px;
}
.layout,
aside {
  display: grid;
  min-height: 0;
  gap: var(--gap);
  grid-template-rows: minmax(0, 1fr);
}
.layout {
  grid-template-columns: minmax(0, 1.95fr) minmax(326px, 1fr);
}
aside.with-links {
  grid-template-rows: minmax(0, 1fr) auto;
}
.card {
  min-height: 0;
  min-width: 0;
  border: 1px solid var(--shell-border);
  border-radius: 12px;
  background: var(--shell-panel);
  padding: var(--inset);
  box-shadow: 0 2px 4px #1e403e05;
}
.session-error {
  color: var(--danger);
}
.workbench :deep(.status) {
  display: inline-flex;
  align-items: center;
  width: fit-content;
  font-size: 13px;
  font-weight: 500;
  padding: 3px 8px;
  border-radius: 5px;
  white-space: nowrap;
  background: color-mix(in srgb, currentColor 9%, var(--shell-panel));
}
.workbench :deep(.status::before) {
  content: '';
  width: 7px;
  height: 7px;
  margin-right: 6px;
  border-radius: 50%;
  background: currentColor;
}
.workbench :deep(.status.success) {
  color: var(--accent);
}
.workbench :deep(.status.error) {
  color: var(--danger);
}
.workbench :deep(.status.warning) {
  color: var(--caution);
}
.workbench :deep(.status.idle) {
  color: var(--secondary);
}
.shortcuts a {
  margin-top: 10px;
  padding: 11px;
  border: 1px solid var(--shell-border);
  border-radius: 6px;
  color: inherit;
}
.shortcuts a:hover {
  background: var(--shell-hover);
  color: var(--accent);
}
.shortcuts .anticon {
  font-size: 22px;
  color: var(--accent);
  padding: 8px;
  background: color-mix(in srgb, currentColor 9%, var(--shell-panel));
  border-radius: 8px;
}
.edgeService .anticon {
  color: #5088c3;
}
.shortcuts strong {
  font-size: 15px;
}
.shortcuts small {
  display: block;
}
.external {
  margin-left: auto;
  font-size: 20px;
  color: var(--secondary);
}
@media (max-width: 1250px) {
  .layout {
    grid-template-columns: minmax(0, 1fr) 292px;
  }
  .workbench {
    --inset: 12px;
  }
}
@media (max-height: 730px) {
  .workbench {
    --inset: 12px;
    --gap: 10px;
  }
  .workbench :deep(h2) {
    font-size: 16px;
  }
  .shortcuts a {
    padding: 6px 10px;
    margin-top: 7px;
  }
}
</style>
