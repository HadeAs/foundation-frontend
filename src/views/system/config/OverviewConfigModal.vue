<script setup lang="ts">
import {
  Alert as AAlert,
  Button as AButton,
  Checkbox as ACheckbox,
  Input as AInput,
  Modal as AModal,
  Select as ASelect,
  Spin as ASpin,
  message,
} from 'ant-design-vue'
import { computed, onBeforeUnmount, ref, shallowRef } from 'vue'

import { getRuntimeConnections, getWorkbenchServices } from '@/api/dashboard'
import { CONFLICT_MESSAGE, getErrorMessage } from '@/api/http'
import { getOverviewConfig, saveOverviewConfig } from '@/api/workbench-config'
import {
  createDraft,
  mergeServices,
  serializeDraft,
  type DraftRow,
} from '@/business/workbench/overview'

const emit = defineEmits<{ close: []; saved: [] }>()
const options = [
  { value: 'show', label: '展示' },
  { value: 'hide', label: '隐藏' },
]
const foundationOptions = [{ value: 'auto', label: '默认折叠' }, ...options]
const config = shallowRef<Awaited<ReturnType<typeof getOverviewConfig>>>()
const services = shallowRef<ReturnType<typeof mergeServices>>([])
const rows = ref<DraftRow[]>([])
const loading = ref(false)
const saving = ref(false)
const loadError = ref('')
const saveError = ref('')
const conflict = ref(false)
const reset = ref(false)
const locked = computed(() => loading.value || saving.value || conflict.value || !config.value)
const serialized = computed(() =>
  serializeDraft(rows.value, reset.value ? new Map() : (config.value?.settings ?? new Map())),
)
const error = computed(() =>
  conflict.value
    ? '配置已被其他用户修改，请关闭后重新打开'
    : serialized.value.error || saveError.value,
)
let controller: AbortController
onBeforeUnmount(() => controller.abort())

async function load() {
  if (loading.value || saving.value) return
  loading.value = true
  loadError.value = ''
  controller = new AbortController()
  const { signal } = controller
  try {
    const [record, directory, snapshot] = await Promise.all([
      getOverviewConfig(signal),
      getWorkbenchServices(signal),
      getRuntimeConnections(signal),
    ])
    if (signal.aborted) return
    services.value = mergeServices(directory, snapshot.items)
    config.value = record
    rows.value = createDraft(services.value, record.settings)
  } catch (cause) {
    if (signal.aborted) return
    controller.abort()
    loadError.value = '配置不可用：' + getErrorMessage(cause)
  } finally {
    loading.value = false
  }
}

function restoreDefaults() {
  if (locked.value) return
  reset.value = true
  rows.value = createDraft(services.value, new Map())
  saveError.value = ''
}

function close() {
  if (!saving.value) emit('close')
}

async function save() {
  const { value } = serialized.value
  if (locked.value || !config.value || !value) return
  saving.value = true
  saveError.value = ''
  try {
    await saveOverviewConfig(config.value, value)
    message.success('运行概览配置已保存')
    emit('saved')
    emit('close')
  } catch (cause) {
    saveError.value = getErrorMessage(cause)
    conflict.value = saveError.value === CONFLICT_MESSAGE
  } finally {
    saving.value = false
  }
}

void load()
</script>

<template>
  <a-modal
    open
    centered
    title="运行概览配置"
    :width="900"
    :mask-closable="false"
    :closable="!saving"
    :keyboard="!saving"
    @cancel="close"
    @ok="save"
  >
    <div v-if="loading" class="loading"><a-spin />正在读取运行概览配置</div>
    <a-alert v-else-if="loadError" type="error" show-icon :message="loadError">
      <template #action><a-button size="small" @click="load">重试</a-button></template>
    </a-alert>
    <template v-else>
      <p class="note">
        对所有用户生效。隐藏的服务不计入首页汇总，后台监控继续运行。<br />
        名称留空使用原名。排序数字小的排在前面，未填排序的服务按异常优先排列。
      </p>
      <a-alert v-if="error" type="error" show-icon :message="error" />
      <div class="scroll">
        <table aria-label="运行概览服务设置">
          <colgroup>
            <col />
            <col style="width: 20%" />
            <col style="width: 27%" />
            <col style="width: 14%" />
            <col style="width: 16%" />
          </colgroup>
          <thead>
            <tr>
              <th>服务</th>
              <th>首页展示</th>
              <th>显示名称</th>
              <th>排序</th>
              <th>参与异常汇总</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in rows" :key="row.key">
              <th scope="row">
                {{ row.name }}<small>{{ row.id }}</small>
              </th>
              <td v-if="!row.id" colspan="4">无监测标识，仅展示</td>
              <template v-else>
                <td>
                  <a-select
                    v-model:value="row.visibility"
                    :aria-label="row.name + '首页展示'"
                    :options="row.foundation ? foundationOptions : options"
                    :disabled="locked"
                  />
                </td>
                <td>
                  <a-input
                    v-model:value="row.alias"
                    :aria-label="row.name + '显示名称'"
                    :placeholder="row.name"
                    :disabled="locked"
                  />
                </td>
                <td>
                  <a-input
                    v-model:value="row.sort"
                    :aria-label="row.name + '排序'"
                    inputmode="numeric"
                    placeholder="自动"
                    :disabled="locked"
                  />
                </td>
                <td>
                  <a-checkbox
                    :checked="row.visibility !== 'hide' && row.summary"
                    @update:checked="row.summary = $event"
                    :aria-label="row.name + '参与异常汇总'"
                    :disabled="locked || row.visibility === 'hide'"
                  />
                </td>
              </template>
            </tr>
            <tr v-if="!rows.length">
              <td colspan="5">暂无服务</td>
            </tr>
          </tbody>
        </table>
      </div>
    </template>
    <template #footer>
      <div class="actions">
        <a-button :disabled="locked" @click="restoreDefaults">恢复默认</a-button>
        <span>{{ config ? '共 ' + rows.length + ' 项服务' : '' }}</span>
        <a-button :disabled="saving" @click="close">取消</a-button>
        <a-button
          type="primary"
          :loading="saving"
          :disabled="locked || !!serialized.error"
          @click="save"
          >保存</a-button
        >
      </div>
    </template>
  </a-modal>
</template>

<style scoped>
.loading,
.actions {
  display: flex;
  align-items: center;
  gap: 8px;
}
.loading {
  justify-content: center;
  min-height: 160px;
}
.actions span {
  margin-right: auto;
  font-size: 13px;
  color: var(--shell-muted);
}
.note {
  margin: 4px 0 10px;
  font-size: 13px;
  line-height: 1.65;
  color: var(--shell-muted);
}
.scroll {
  overflow: auto;
  max-height: min(65vh, max(128px, 100dvh - 290px));
  margin-top: 8px;
}
table {
  width: 100%;
  min-width: 740px;
  table-layout: fixed;
  border-collapse: collapse;
  text-align: left;
  color: var(--shell-ink);
}
th,
td {
  padding: 6px 10px;
  border-bottom: 1px solid var(--shell-border);
  font-weight: 400;
  overflow-wrap: anywhere;
}
thead th {
  position: sticky;
  top: 0;
  z-index: 2;
  font-weight: 600;
  font-size: 13px;
  background: var(--shell-hover);
}
tbody th {
  line-height: 1.35;
}
small {
  display: block;
  color: var(--shell-muted);
  font-size: 12px;
}
tr > :last-child {
  text-align: center;
}
tbody tr:hover {
  background: var(--shell-hover);
}
td :deep(.ant-select) {
  width: 100%;
}
</style>
