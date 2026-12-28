<script setup lang="ts">
import { LoadingOutlined } from '@ant-design/icons-vue'
import { Switch as ASwitch } from 'ant-design-vue'
import { computed, onDeactivated, ref, watch } from 'vue'
import type { ManagementLink } from './management-links'
import { time, type ServiceRow } from './runtime-connections'
import VerificationModal from './VerificationModal.vue'

const showFoundation = defineModel<boolean>('showFoundation', { required: true })
const props = defineProps<{
  rows: ServiceRow[]
  settingsError: boolean
  links: ManagementLink[]
  loading: boolean
  connectionError: string
  directoryError: string
}>()

const manualNames = computed(() => props.rows.filter((row) => row.manual).map((row) => row.name))
const page = ref(1)
const pageSize = 9
const pageCount = computed(() => Math.ceil(props.rows.length / pageSize))
const visible = computed(() => props.rows.slice((page.value - 1) * pageSize, page.value * pageSize))
watch(pageCount, (count) => {
  page.value = Math.max(1, Math.min(page.value, count))
})
const selectedKey = ref<string>()
const selected = computed(() => props.rows.find((row) => row.key === selectedKey.value))
watch(selected, (row) => {
  if (!row) selectedKey.value = undefined
})
onDeactivated(() => {
  selectedKey.value = undefined
})
</script>

<template>
  <article class="connections" aria-label="运行连接">
    <header>
      <h2>运行连接</h2>
      <label class="foundation"
        >显示基础服务
        <a-switch v-model:checked="showFoundation" size="small" aria-label="显示基础服务" />
      </label>
      <small v-if="rows.length"
        >{{ rows.length - manualNames.length }} 项监测 / {{ manualNames.length }} 项人工核查</small
      >
    </header>
    <p v-if="settingsError" role="alert">配置读取失败，使用默认展示</p>
    <p v-if="directoryError" role="alert">服务目录读取失败：{{ directoryError }}</p>
    <p v-if="connectionError" role="alert">连接状态读取失败：{{ connectionError }}</p>
    <div v-if="!rows.length" class="placeholder">
      <template v-if="loading"><LoadingOutlined /> 正在读取连接状态</template>
      <template v-else-if="connectionError">连接状态待核实，请刷新重试</template>
      <template v-else>暂无连接状态</template>
    </div>
    <div v-else class="table-wrap">
      <table>
        <colgroup>
          <col />
          <col class="address" />
          <col class="state" />
          <col class="checked" />
          <col class="duration" />
          <col class="action" />
        </colgroup>
        <thead>
          <tr>
            <th>服务名称</th>
            <th>地址 / 端口</th>
            <th>状态</th>
            <th>检测时间</th>
            <th>耗时</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(row, i) in visible"
            :key="row.key"
            :class="{ separator: i && visible[i - 1].group !== row.group }"
          >
            <th scope="row" :title="row.group + ' · ' + row.name">
              <strong>{{ row.name }}</strong>
            </th>
            <td :title="row.address">{{ row.address }}</td>
            <td>
              <span
                class="status"
                :class="row.display.color"
                :title="row.display.reason || row.item?.message"
                >{{ row.display.label }}</span
              >
            </td>
            <td :title="time(row.item?.checkedAt)">{{ time(row.item?.checkedAt, true) }}</td>
            <td>{{ row.item?.durationMillis == null ? '—' : row.item.durationMillis + ' ms' }}</td>
            <td>
              <button :aria-label="'查看验证 ' + row.name" @click="selectedKey = row.key">
                查看验证
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <footer v-if="rows.length">
      <span
        >{{ manualNames.length ? manualNames.join('、') + '需人工核查。' : ''
        }}{{ links.length ? '运维平台需独立登录。' : '' }}</span
      >
      <div v-if="pageCount > 1">
        <button :disabled="page === 1" @click="page--">上一页</button>
        {{ page }} / {{ pageCount }}
        <button :disabled="page === pageCount" @click="page++">下一页</button>
      </div>
    </footer>
    <VerificationModal
      v-if="selected"
      :row="selected"
      :links="links"
      @close="selectedKey = undefined"
    />
  </article>
</template>

<style scoped>
article.connections {
  display: flex;
  flex-direction: column;
  container-type: inline-size;
  padding-block: 0;
}
header,
footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}
header {
  flex-wrap: wrap;
  padding-block: clamp(9px, 1.8vh, 20px);
}
.foundation {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin: 0 auto 0 8px;
  color: var(--secondary);
  font-size: 13px;
  cursor: pointer;
}
footer {
  padding-block: 1.4vh;
  font-size: 12px;
  color: var(--secondary);
}
footer div {
  white-space: nowrap;
}
p {
  margin: 0 0 6px;
  color: var(--danger);
  font-size: 13px;
  overflow-wrap: anywhere;
}
.placeholder {
  margin: auto;
  color: var(--secondary);
}
.table-wrap {
  flex: 1;
  min-height: 0;
  overflow: auto;
}
table {
  width: 100%;
  height: 100%;
  table-layout: fixed;
  font-variant-numeric: tabular-nums;
  border-collapse: collapse;
  font-size: 14px;
  white-space: nowrap;
}
.address {
  width: 28%;
}
.state {
  width: 16%;
}
.checked {
  width: 14%;
}
.duration {
  width: 12%;
}
.action {
  width: 70px;
}
td,
th {
  padding: 0 3px;
  text-align: left;
  border-bottom: 1px solid color-mix(in srgb, var(--shell-border) 60%, transparent);
  overflow: hidden;
  text-overflow: ellipsis;
}
thead th {
  height: 30px;
  font-size: 12px;
  color: var(--secondary);
  background: var(--shell-hover);
  font-weight: 400;
}
tr > :last-child {
  text-align: right;
}
tbody th {
  font-weight: 600;
}
td:nth-child(2) {
  color: var(--secondary);
  font:
    13px ui-monospace,
    monospace;
}
.separator > * {
  border-top: 1px solid color-mix(in srgb, var(--secondary) 32%, var(--shell-panel));
}
tbody tr:hover {
  background: var(--shell-hover);
}
button:not(.ant-switch) {
  border: 0;
  background: none;
  color: var(--accent);
  padding: 4px;
  cursor: pointer;
  font-size: 13px;
}
button:not(.ant-switch):hover {
  text-decoration: underline;
}
button:disabled {
  color: var(--secondary);
  cursor: default;
  opacity: 0.6;
}
button:focus-visible {
  outline-offset: -2px;
}
@container (max-width: 660px) {
  table {
    font-size: 13px;
  }
  .action {
    width: 66px;
  }
  td:nth-child(2) {
    font-size: 12px;
  }
  .status {
    padding-inline: 4px;
  }
}
@media (max-height: 730px) {
  header,
  footer {
    padding-block: 7px;
  }
}
</style>
