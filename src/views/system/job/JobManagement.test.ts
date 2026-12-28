import { flushPromises, mount } from '@vue/test-utils'
import { Form, message } from 'ant-design-vue'
import { nextTick } from 'vue'
import { afterEach, expect, it, vi } from 'vitest'
import { apiClient } from '@/api/http'
import JobManagement from './index.vue'

afterEach(() => {
  vi.restoreAllMocks()
  message.destroy()
})

async function openJob(edit = false) {
  const record = {
    jobName: '核查',
    jobId: 5,
    version: 7,
    scheduleType: 'INTERVAL',
    intervalMillis: 1000,
    logPolicy: 'ALL',
  }
  vi.spyOn(apiClient, 'get').mockImplementation(async (url) => ({
    data: { data: url.endsWith('/handlers') ? [] : { records: [record], total: 1 } },
  }))
  const post = vi.spyOn(apiClient, 'post').mockResolvedValue({ data: { data: record } })
  const put = vi.spyOn(apiClient, 'put').mockResolvedValue({ data: { data: record } })
  const wrapper = mount(JobManagement, {
    global: {
      stubs: {
        ResizableTable: {
          props: ['dataSource'],
          template: `<div><slot v-for="row in dataSource" name="bodyCell" :record="row" :column="{key:'action'}" /></div>`,
        },
        AModal: {
          props: ['open'],
          emits: ['ok'],
          template:
            '<section v-if="open"><slot/><button class="save" @click="$emit(\'ok\')">保存</button></section>',
        },
      },
    },
  })
  await flushPromises()
  await wrapper
    .findAll('button')
    .find((btn) => btn.text() === (edit ? '编辑' : '新增任务'))!
    .trigger('click')
  await flushPromises()
  const model = wrapper.getComponent(Form).props('model')!
  return { wrapper, model, post, put }
}

it('编辑亚秒任务时改为汇总、禁止并发、零重试，并提交当前版本', async () => {
  const { wrapper, model, put } = await openJob(true)
  try {
    Object.assign(model, { concurrencyPolicy: 'ALLOW', maxRetries: 10 })
    await nextTick()
    expect(model.failureStrategy).toBe('RETRY_THEN_FAIL')
    expect(model.concurrencyPolicy).toBe('ALLOW')
    model.intervalMillis = 999
    await nextTick()
    expect(model).toMatchObject({
      logPolicy: 'SUMMARY',
      concurrencyPolicy: 'FORBID',
      maxRetries: 0,
    })
    await wrapper.get('.save').trigger('click')
    await vi.waitFor(() => expect(put).toHaveBeenCalledTimes(1))
    expect(put).toHaveBeenCalledWith(
      '/api/v1/system/jobs/5',
      expect.objectContaining({
        version: 7,
        intervalMillis: 999,
        logPolicy: 'SUMMARY',
        concurrencyPolicy: 'FORBID',
        maxRetries: 0,
      }),
    )
  } finally {
    wrapper.unmount()
  }
})

it('保存拦截超时、重试越界和未知策略，纠正后允许提交上限值', async () => {
  const { wrapper, model, post } = await openJob()
  try {
    Object.assign(model, {
      jobName: '巡检',
      maxRetries: 11,
      timeoutSeconds: 86401,
      concurrencyPolicy: 'UNKNOWN',
      failureStrategy: 'UNKNOWN',
    })
    await wrapper.get('.save').trigger('click')
    await vi.waitFor(() => expect(wrapper.text()).toContain('请输入 1～86400'))
    expect(wrapper.text()).toContain('请输入 0～10')
    expect(wrapper.text()).toContain('请选择有效的并发策略')
    expect(wrapper.text()).toContain('请选择有效的失败策略')
    expect(wrapper.get('details').attributes()).toHaveProperty('open')
    expect(post).not.toHaveBeenCalled()
    Object.assign(model, {
      maxRetries: 10,
      timeoutSeconds: 86400,
      concurrencyPolicy: 'ALLOW',
      failureStrategy: 'RETRY_THEN_FAIL',
    })
    await wrapper.get('.save').trigger('click')
    await vi.waitFor(() => expect(post).toHaveBeenCalledTimes(1))
    expect(post).toHaveBeenCalledWith(
      '/api/v1/system/jobs',
      expect.objectContaining({
        maxRetries: 10,
        timeoutSeconds: 86400,
        concurrencyPolicy: 'ALLOW',
        failureStrategy: 'RETRY_THEN_FAIL',
      }),
    )
  } finally {
    wrapper.unmount()
  }
})
