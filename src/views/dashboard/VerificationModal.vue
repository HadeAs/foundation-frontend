<script setup lang="ts">
import { Modal as AModal } from 'ant-design-vue'
import { computed, ref } from 'vue'
import { displayAddress, verificationPath, type ManagementLink } from './management-links'
import { time, type ServiceRow } from './runtime-connections'

const props = defineProps<{ row: ServiceRow; links: ManagementLink[] }>()
const emit = defineEmits<{ close: [] }>()
const open = ref(true)
const action = computed(() => props.links.find((link) => link.key === props.row.service.linkKey))
const communication = computed(() => {
  const result = props.row.item?.lastCommunicationStatus
  return result === 'SUCCESS' ? '成功' : result === 'FAILURE' ? '失败' : ''
})
</script>

<template>
  <a-modal
    v-model:open="open"
    :title="row.name + ' · ' + row.display.label"
    :width="510"
    centered
    :footer="null"
    :after-close="() => emit('close')"
  >
    <div class="verify">
      <div class="meta">{{ row.group }} / {{ displayAddress(row.service.address) }}</div>
      <div>
        {{ row.service.protocol || row.item?.kind || '—' }} ·
        {{ row.service.purpose || '未配置用途' }}
      </div>
      <p v-if="row.display.reason" class="hint">{{ row.display.reason }}</p>
      <p v-if="row.item?.message">{{ row.item.message }}</p>
      <dl v-if="!row.manual">
        <dt>最近检测</dt>
        <dd>{{ time(row.item?.checkedAt) }}</dd>
        <dt>最近成功</dt>
        <dd>{{ time(row.item?.lastSuccessAt) }}</dd>
        <dt>检测耗时</dt>
        <dd>{{ row.item?.durationMillis == null ? '—' : row.item.durationMillis + ' ms' }}</dd>
        <dt>连续失败</dt>
        <dd>{{ row.item?.consecutiveFailures ?? '—' }}</dd>
        <template v-if="row.item?.lastCommunicationAt">
          <dt>最近通信</dt>
          <dd>{{ time(row.item.lastCommunicationAt) }}</dd>
        </template>
        <template v-if="communication"
          ><dt>通信结果</dt>
          <dd>{{ communication }}</dd></template
        >
      </dl>
      <p v-if="row.item?.id === 'nari.mqtt'">客户端在线不代表扫码成功，请另查扫码及绑箱记录。</p>
      <p v-if="row.item?.id === 'nari.sap.warehouse'">
        端口可达不代表认证或缴库成功，请核对原申请回执。
      </p>
      <h3>如何验证</h3>
      <p>{{ row.service.verification || '暂无验证步骤' }}</p>
      <template v-if="action">
        <p class="meta">{{ verificationPath(action.key) }}</p>
        <a :href="action.href" target="_blank" rel="noopener noreferrer"
          >打开 {{ action.name }} ↗</a
        >
      </template>
      <button v-else-if="links.length" disabled>暂无可用运维入口</button>
    </div>
  </a-modal>
</template>

<style scoped>
.verify {
  overflow-wrap: anywhere;
  line-height: 1.65;
}
.meta,
dt {
  color: var(--shell-muted);
  font-size: 13px;
}
.hint {
  color: var(--brand-deep);
}
dl {
  display: grid;
  grid-template-columns: 90px 1fr;
  gap: 4px;
  margin: 12px 0;
  padding: 10px 12px;
  background: var(--shell-hover);
}
dd {
  margin: 0;
  font-variant-numeric: tabular-nums;
}
h3 {
  font-size: 15px;
  margin: 14px 0 0;
}
p {
  margin: 8px 0;
  white-space: pre-line;
}
a,
button {
  display: inline-block;
  padding: 7px 14px;
  border: none;
  border-radius: 6px;
}
a {
  color: white;
  background: #00796d;
}
a:hover {
  background: #04685e;
}
</style>
