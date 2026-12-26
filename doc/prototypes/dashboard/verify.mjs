// 仅做本地 DOM 交互检查，不加载页面外部资源。
import assert from 'node:assert/strict'
import { log } from 'node:console'
import { readFileSync } from 'node:fs'
import { URL } from 'node:url'
import { Window } from 'happy-dom'

const read = (name) => readFileSync(new URL(name, import.meta.url), 'utf8')
const win = new Window({ url: 'http://prototype.local/?variant=C' })
const doc = win.document
win.fetch = () => assert.fail('离线评审不应请求接口')
const html = read('index.html')
doc.write(html.replace(/<script[^>]*><\/script>|<link[^>]*>|<img[^>]*>/g, ''))
for (const src of ['data.js', 'prototype.js']) win.eval(read(src))
const get = (selector) => {
  const el = doc.querySelector(selector)
  assert.ok(el, selector)
  return el
}
const click = (selector) => get(selector).click()
const count = (selector) => doc.querySelectorAll(selector).length
const close = () => click('[data-close]')
function scene(name) {
  get('#scene').value = name
  get('#scene').dispatchEvent(new win.Event('change'))
}
function arrow(el) {
  el.dispatchEvent(new win.KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }))
}
try {
  get('main.C')
  arrow(get('#scene'))
  get('main.C')
  arrow(doc.body)
  get('main.A')
  assert.match(win.location.search, /variant=A/)
  for (const variant of ['A', 'B', 'C']) {
    scene('issue')
    get('main.' + variant)
    const overview = variant === 'A'
    const metrics = overview
      ? ['plan', 'done', 'warehouse', 'receiving']
      : win.dashboardDemo.indicators
    assert.equal(count('.system'), 4)
    assert.equal(count('.system .bad'), 1)
    assert.equal(count('.indicators button'), metrics.length)
    assert.equal(count('.shortcuts button'), 4)
    assert.equal(count('.point'), overview ? 0 : 7)
    assert.equal(count('.legend button'), overview ? 0 : 4)
    if (overview) {
      assert.equal(count('.charts,.trend,.donut'), 0)
      assert.equal(count('main tbody tr'), 12)
      assert.match(get('.transport h2').textContent, /17 条/)
      assert.match(get('.transport thead').textContent, /更新时间 ↓/)
      click('.transport [data-list="running"]')
      assert.match(get('#dialogTitle').textContent, /不限日期/)
      assert.equal(count('#viewer tbody tr'), 17)
      assert.match(get('#viewer tbody').textContent, /2026-12-24/)
      close()
      assert.match(get('.alert-count[data-list="failed"]').textContent, /今日失败3/)
      assert.match(get('.alert-count[data-list="uncertain"]').textContent, /状态未知1/)
      click('.alert-record')
      assert.match(get('#viewer').textContent, /未收到调度回执/)
      close()
      click('[data-filter="uncertain"]')
      assert.equal(count('main tbody tr'), 1)
      click('.transport [data-list="uncertain"]')
      assert.match(get('#viewer tbody').textContent, /2026-12-24/)
      close()
      click('[data-filter="all"]')
      const times = [...doc.querySelectorAll('main tbody tr')].map(
        (row) => row.lastElementChild.textContent,
      )
      assert.deepEqual(times, [...times].sort().reverse())
      click('main [data-task="YS261224131"]')
      assert.match(get('#viewer').textContent, /更新时间2026-12-25.*状态更新时间2026-12-24/s)
      close()
      click('#businessRefresh')
      assert.equal(get('#businessRefresh').disabled, true)
      click('[data-filter="failed"]')
      await new Promise((resolve) => win.setTimeout(resolve, 500))
      assert.equal(get('#businessTime').textContent, '14:33')
      assert.equal(get('#connectionTime').textContent, '14:32')
      get('[data-filter="failed"][aria-pressed="true"]')
      assert.equal(count('main [data-task="YS261224131"]'), 0)
      click('.alert-count[data-list="failed"]')
      assert.equal(count('#viewer tbody tr'), 3)
      assert.equal(count('#viewer [data-task="YS261224131"]'), 0)
      close()
    }
    click('[data-connections]')
    assert.equal(count('.connection-row'), 6)
    click('#viewer [data-system="2"]')
    assert.match(get('#viewer').textContent, /避免重复提交/)
    click('[data-back]')
    assert.equal(count('.connection-row'), 6)
    close()
    click('[data-filter="failed"]')
    assert.equal(count('main tbody tr'), 3)
    click('main [data-task]')
    assert.match(get('#viewer').textContent, /目标位置已占用/)
    close()
    for (const btn of doc.querySelectorAll('.point,.legend button')) {
      const expected = Number(btn.querySelector('b').textContent)
      btn.click()
      assert.equal(count('#viewer tbody tr'), expected)
      click('#viewer [data-task]')
      click('[data-back]')
      assert.equal(count('#viewer tbody tr'), expected)
      close()
    }
    for (const key of metrics) {
      const btn = get('[data-metric="' + key + '"]')
      const expected = Number(btn.querySelector('b').textContent)
      btn.click()
      if (variant === 'C') {
        assert.equal(count('.focus tbody tr'), expected)
        click('.focus [data-metric="overview"]')
      } else {
        assert.equal(count('#viewer tbody tr'), expected)
        close()
      }
    }
    scene('normal')
    assert.equal(count('.system .good'), 4)
    assert.equal(count('.notice'), 0)
    if (overview) assert.match(get('.task-alerts').textContent, /暂无今日失败或状态未知的任务/)
    click('[data-system="2"]')
    assert.match(get('#viewer').textContent, /不代表认证或缴库申请成功/)
    close()
    scene('mixed')
    assert.match(get('.systems').textContent, /告警.*未配置.*停用/s)
    for (const state of ['stale', 'offline']) {
      scene(state)
      assert.equal(count('.system .gray'), 4)
      assert.equal(count('.system .good'), 0)
      assert.equal(count('.indicators button'), metrics.length)
    }
    scene('empty')
    assert.equal(count('.point,.donut,main tbody'), 0)
    scene('loading')
    assert.equal(count('.loading'), 2)
    scene('error')
    assert.equal(count('.indicators button'), 0)
    assert.equal(count('.system .good'), 4)
    click('[data-retry]')
    get('.indicators')
    click('[data-step="1"]')
  }
  get('main.A')
  click('[data-step="-1"]')
  get('main.C')
  scene('offline')
  click('#refresh')
  assert.equal(get('#refresh').disabled, true)
  await new Promise((resolve) => win.setTimeout(resolve, 500))
  assert.equal(count('.system .good'), 4)
  log(
    '工作台离线检查通过：三种布局、八种场景、A 版跨日筛选与分区刷新、指标和提醒明细、B/C 图表、弹窗返回与切换。',
  )
} finally {
  await win.happyDOM.abort()
  win.close()
}
