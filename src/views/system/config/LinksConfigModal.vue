<script setup lang="ts">
import {
  Alert as AAlert,
  Button as AButton,
  Input as AInput,
  Modal as AModal,
  RadioGroup as ARadioGroup,
  Spin as ASpin,
  message,
} from 'ant-design-vue'
import { computed, onBeforeUnmount, ref, shallowRef } from 'vue'

import { getWorkbenchServices, type WorkbenchDirectory } from '@/api/dashboard'
import { CONFLICT_MESSAGE, getErrorMessage } from '@/api/http'
import { getLinksConfig, saveLinksConfig } from '@/api/workbench-config'
import { normalizeRoot, parseLinks, platforms, serializeLinks } from '@/business/workbench/links'
import { refreshWorkbenchDirectory } from '@/composables/workbench-directory'

const emit = defineEmits<{ close: []; saved: [] }>()
const modes = [
  { value: 'default', label: '沿用部署地址' },
  { value: 'custom', label: '自定义' },
  { value: 'disabled', label: '停用' },
]
const config = ref<Awaited<ReturnType<typeof getLinksConfig>>>()
const preview = shallowRef<WorkbenchDirectory['links']>()
const previewError = ref(false)
const loading = ref(false)
const saving = ref(false)
const loadError = ref('')
const saveError = ref('')
const conflict = computed(() => saveError.value === CONFLICT_MESSAGE)
const locked = computed(() => !config.value || loading.value || saving.value || conflict.value)
const serialized = computed(() => config.value && serializeLinks(config.value.settings))
let controller: AbortController
onBeforeUnmount(() => controller.abort())

async function load() {
  if (saving.value || loading.value) return
  controller?.abort()
  controller = new AbortController()
  const { signal } = controller
  loading.value = true
  config.value = undefined
  preview.value = undefined
  previewError.value = false
  loadError.value = saveError.value = ''
  try {
    const record = getLinksConfig(signal)
    const directory = getWorkbenchServices(signal).catch(() => undefined)
    const [current, effective] = await Promise.all([record, directory])
    if (signal.aborted) return
    config.value = current
    preview.value = effective?.links
    previewError.value = !effective
  } catch (cause) {
    if (signal.aborted) return
    controller.abort()
    loadError.value = getErrorMessage(cause) + '。请检查业务库 V106 迁移和配置内容。'
  } finally {
    loading.value = false
  }
}

function restoreDefaults() {
  if (!config.value || locked.value) return
  config.value.settings = parseLinks('{}')
  saveError.value = ''
}

function close() {
  if (!saving.value) emit('close')
}

async function save() {
  if (locked.value || !config.value || !serialized.value?.value) return
  saving.value = true
  saveError.value = ''
  try {
    await saveLinksConfig(config.value, serialized.value.value)
    emit('saved')
    emit('close')
    message.success('运维快捷入口配置已保存')
    void refreshWorkbenchDirectory().catch(() => message.warning('服务目录刷新失败，请刷新工作台'))
  } catch (cause) {
    saveError.value = getErrorMessage(cause)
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
    title="运维快捷入口配置"
    :width="660"
    :mask-closable="false"
    :closable="!saving"
    :keyboard="!saving"
    @cancel="close"
    @ok="save"
  >
    <div v-if="loading" class="loading"><a-spin />正在读取运维快捷入口配置</div>
    <a-alert v-else-if="loadError" type="error" show-icon :message="loadError">
      <template #action><a-button size="small" @click="load">重试</a-button></template>
    </a-alert>
    <div v-else-if="config" class="settings">
      <p>仅修改工作台的管理入口，不影响服务连接。自定义地址须使用部署端信任的主机。</p>
      <section v-for="site in platforms" :key="site.key" :aria-label="site.name">
        <div class="heading">
          <strong>{{ site.name }}</strong>
          <a-radio-group
            v-model:value="config.settings[site.key].mode"
            :options="modes"
            option-type="button"
            :disabled="locked"
            :aria-label="site.name + ' 地址方式'"
            @change="saveError = ''"
          />
        </div>
        <p>
          当前生效地址：<span>{{
            previewError
              ? '服务目录暂不可用'
              : normalizeRoot(preview?.[site.key]) || '未配置或已停用'
          }}</span>
        </p>
        <a-input
          v-if="config.settings[site.key].mode === 'custom'"
          v-model:value="config.settings[site.key].address"
          :aria-label="site.name + ' 自定义地址'"
          :disabled="locked"
          placeholder="例如 https://ops.example.com:9443/"
          @input="saveError = ''"
        />
      </section>
      <a-alert
        v-if="conflict"
        type="warning"
        show-icon
        message="配置已被其他用户修改，请重新读取后再编辑。"
      >
        <template #action><a-button size="small" @click="load">重新读取</a-button></template>
      </a-alert>
      <a-alert
        v-else-if="serialized?.error || saveError"
        type="error"
        show-icon
        :message="serialized?.error || saveError"
      />
    </div>
    <template #footer>
      <div class="actions">
        <a-button :disabled="locked" @click="restoreDefaults">恢复默认</a-button>
        <a-button :disabled="saving" @click="close">取消</a-button>
        <a-button
          type="primary"
          :loading="saving"
          :disabled="locked || !serialized?.value"
          @click="save"
          >保存</a-button
        >
      </div>
    </template>
  </a-modal>
</template>

<style scoped>
.settings {
  max-height: 65vh;
  overflow: auto;
  padding-top: 4px;
}
.loading,
.actions,
.heading {
  display: flex;
  align-items: center;
  gap: 8px;
}
.loading {
  min-height: 160px;
  justify-content: center;
}
.actions > :first-child {
  margin-right: auto;
}
.heading {
  justify-content: space-between;
  flex-wrap: wrap;
}
section {
  display: grid;
  gap: 8px;
  padding-block: 14px;
}
section + section {
  border-top: 1px solid var(--shell-border);
}
p {
  margin: 0;
  font-size: 13px;
  color: var(--shell-muted);
  overflow-wrap: anywhere;
}
strong,
p span {
  color: var(--shell-ink);
}
</style>
