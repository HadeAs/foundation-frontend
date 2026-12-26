// 首页工作台离线评审；不调用网络或正式页面。
/* global document, URLSearchParams, location, history, URL, clearTimeout, setTimeout */
const { statuses, business, shortcuts, indicators, segments, dayLabels, clock, demoData } =
  globalThis.dashboardDemo
const $ = (id) => document.getElementById(id)
const paths = {
  home: 'M2 11 12 2l10 9M5 9v12h5v-7h4v7h5V9',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  box: 'M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10M7 5l9 5',
  down: 'm6 9 6 6 6-6',
  menu: 'M3 5h18M3 19h18M10 12h11M6 9l-3 3 3 3',
  location: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  user: 'M17 8a5 5 0 1 1-10 0 5 5 0 1 1 10 0M3 22a9 9 0 0 1 18 0',
  pin: 'M9 3h6v7l3 4v2H6v-2l3-4zM12 16v6',
  factory: 'M3 21V10l6 3V9l6 4V3h5l1 18zM6 17h1m3 0h1m3 0h1',
  warehouse: 'M2 21V8l10-6 10 6v13M6 21V10h12v11M6 14h12M6 18h12',
  document: 'M5 2h10l5 5v15H5zM14 2v6h6M9 12h7m-7 5h5',
  truck:
    'M3 15V5h12v10M15 9h4l3 4v4h-2M9 17h6M3 17H2M9 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0M20 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
  calendar: 'M3 5h18v16H3zM3 10h18M8 2v6m8-6v6M7 15h2m3 0h5',
  alert: 'M12 3 2 21h20zM12 10v4m0 3v.2',
  check: 'm5 12 5 5 9-10',
  refresh: 'M21 4v6h-6M3 20v-6h6M21 10A9 9 0 0 0 4 7M3 14a9 9 0 0 0 17 3',
  close: 'M5 5l14 14M19 5 5 19',
  loading: 'M21 12a9 9 0 1 1-9-9',
  database: 'M3 6a9 4 0 1 0 18 0A9 4 0 1 0 3 6v12a9 4 0 0 0 18 0V6M3 12a9 4 0 0 0 18 0',
}
const icon = (name) =>
  `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`
const badge = (key) => `<span class="status ${statuses[key][1]}">${statuses[key][0]}</span>`
const variants = { A: '综合总览', B: '调度优先', C: '业务分区' }
const todayMetrics = ['plan', 'done', 'warehouse', 'receiving']
const taskFilters = { running: '执行中', failed: '今日失败', uncertain: '状态未知', all: '全部' }
const params = new URLSearchParams(location.search)
let variant = Object.hasOwn(variants, params.get('variant')) ? params.get('variant') : 'A'
const scene = $('scene')
scene.value = params.get('scene') || 'issue'
if (!scene.value) scene.value = 'issue'
let data,
  filter = variant === 'A' ? 'running' : 'all',
  section = 'overview',
  refreshTime = 872,
  businessTime = 872,
  refreshTimer,
  businessTimer
const dialog = $('viewer')
const link = (label, action) => `<button class="link" ${action}>${label}</button>`
const empty = (msg = '暂无记录') => `<div class="placeholder">${icon('box')}${msg}</div>`

function connectionPanel() {
  const loading = scene.value === 'loading'
  const offline = scene.value === 'offline'
  const stale = scene.value === 'stale'
  const notice = {
    issue: 'SAP 缴库连接异常，提交缴库申请可能受影响。',
    mixed: 'WMS 连接告警，SAP 未配置，AGV 调度已停用。',
    offline: '连接状态读取失败，以下为上次记录。',
    stale: '上次检查结果已过期，当前连接状态未知。',
  }[scene.value]
  const actions = loading
    ? ''
    : `${link('全部连接', 'data-connections')}
    <button id="refresh" class="refresh">${icon('refresh')}${offline || stale ? '重试' : '刷新'}</button>`

  return `<section class="panel connections">
    <header><h1>运行连接状态</h1>
      <div class="tools">${!loading && variant !== 'B' ? `<small>${offline || stale ? '上次更新' : '更新于'} <time id="connectionTime">${clock(offline || stale ? 850 : refreshTime)}</time></small>` : ''}${actions}</div>
    </header>
    ${
      loading
        ? loadingView()
        : `<div class="systems">${data.connections
            .slice(0, 4)
            .map(
              (item) =>
                `<button class="system ${item.status}" data-system="${item.index}">
        <span class="symbol">${icon(item.icon)}</span>
        <span class="system-name">${item.name}${variant === 'B' ? `<small>${item.service}</small>` : ''}</span>
        ${badge(item.status)}
      </button>`,
            )
            .join('')}</div>`
    }
    ${notice ? `<div class="notice ${scene.value}">${icon('alert')}<span>${notice}</span>${link('查看详情', scene.value === 'issue' ? 'data-system="2"' : 'data-connections')}</div>` : ''}
  </section>`
}

function metrics(keys = indicators) {
  return `<section class="panel indicators" aria-label="业务概况">${keys
    .map(
      (key) =>
        `<button data-metric="${key}" class="${key === section ? 'chosen' : ''}">
     <span>${business[key][2]}</span><b class="${key === 'failed' && data.lists.failed.length ? 'red' : ''}">${data.lists[key].length}</b>
    </button>`,
    )
    .join('')}</section>`
}

function trendChart() {
  const vals = data.trend
  const total = vals.reduce((sum, v) => sum + v, 0)
  const y = (n) => 100 - n / 1.6
  const points = vals.map((n, i) => `${i * 100},${y(n)}`).join(' ')
  return `<section class="panel trend">
    <header><h2>近 7 天运输完成趋势</h2><small>合计 <b>${total}</b> 单</small></header>
    ${
      total
        ? `<div class="plot">
    ${[0, 40, 80, 120, 160].map((n) => `<span class="guide" style="top:${y(n)}%"><span>${n}</span></span>`).join('')}
    <svg viewBox="0 0 600 100" preserveAspectRatio="none" aria-hidden="true">
      <defs><linearGradient id="wash" x2="0" y2="1"><stop stop-color="#0d9496" stop-opacity=".21"/><stop offset="1" stop-color="#0d9496" stop-opacity=".01"/></linearGradient></defs>
      <polygon points="0,100 ${points} 600,100" fill="url(#wash)" />
      <polyline points="${points}" fill="none" stroke="#0d9496" stroke-width="2.5" vector-effect="non-scaling-stroke"/>
    </svg>
    ${vals.map((n, i) => `<button class="point" data-day="${i}" style="left:${(i / 6) * 100}%;--level:${y(n)}%" aria-label="${dayLabels[i]} 完成 ${n} 单，查看明细"><b>${n}</b><span>${i === 6 ? '今天' : dayLabels[i]}</span></button>`).join('')}
    </div>`
        : empty('近 7 天暂无完成记录')
    }
  </section>`
}

function distribution() {
  const colors = ['#0d9496', '#edaf46', '#5181ba', '#d65b56']
  const total = segments.reduce((count, key) => count + data.lists[key].length, 0)
  let end = 0
  const stops = segments.map((key, i) => {
    const start = end
    end += (data.lists[key].length / (total || 1)) * 100
    return `${colors[i]} ${start}% ${end}%`
  })
  return `<section class="panel distribution">
    <header><h2>运输任务状态分布</h2><small>当前未完成</small></header>
    ${
      total
        ? `<div class="chart-body">
      <div class="donut" style="background:conic-gradient(${stops.join(',')})"><div><b>${total}</b>项任务</div></div>
      <div class="legend">${segments.map((key, i) => `<button data-list="${key}"><i style="background:${colors[i]}"></i>${statuses[key][0]}<b>${data.lists[key].length}</b></button>`).join('')}</div>
    </div>`
        : empty('暂无未完成任务')
    }
  </section>`
}

function table(headers, rows) {
  if (!rows.length) return empty()
  return `<div class="table-scroll"><table><thead><tr>${headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
  <tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
}
function records(key, rows) {
  const columns = {
    plan: ['计划单号', '生产订单号', '所属产线', '计划数量', '开工时间'],
    warehouse: ['缴库申请号', 'SAP 凭证号', '缴库成功时间'],
    receiving: ['接收单号', '料箱编码', '接收时间'],
  }
  if (columns[key]) return table(columns[key], rows)
  const byUpdate = variant === 'A' && key !== 'done'
  return table(
    [
      '运输任务号',
      '起点',
      '终点',
      'AGV',
      '状态',
      byUpdate ? '更新时间 ↓' : key === 'done' ? '完成时间' : '状态更新',
    ],
    rows.map((r) => [
      link(r.no, `data-task="${r.no}"`),
      r.from,
      r.to,
      r.vehicle,
      badge(r.status),
      byUpdate ? r.updatedTime : r.time,
    ]),
  )
}
function transport() {
  const choices = [
    ['all', '全部'],
    ['running', '执行中'],
    ['failed', '异常'],
  ]
  return `<section class="panel transport"><header>
      <h2>今日运输动态</h2>
      <div class="tools">
        <div class="choices">${choices.map(([key, label]) => `<button data-filter="${key}" aria-pressed="${filter === key}">${label}</button>`).join('')}</div>
        ${link('查看全部', `data-list="${filter}"`)}
      </div></header>
      ${records(filter, data.lists[filter].slice(0, 12))}</section>`
}
function attention() {
  const alerts = data.connections.filter((c) => c.status !== 'up')
  const failures = data.lists.failed
  const group = (label, action, count, style) =>
    `<button ${action}><i class="dot ${style}"></i>${label}<strong>${count}</strong>${icon('down')}</button>`
  return `<section class="panel attention"><header><h2>需要关注</h2></header>
    ${failures.length ? group('运输任务失败', 'data-list="failed"', failures.length, 'bad') : ''}
    ${alerts.length ? group(scene.value === 'issue' ? '连接异常' : '需核对的连接', 'data-connections', alerts.length, 'warn') : ''}
    ${!alerts.length && !failures.length ? `<div class="clear">${icon('check')}暂无待关注事项</div>` : ''}
    </section>`
}
function shortcutsView() {
  return `<section class="panel shortcuts"><header><h2>常用功能</h2></header><div>${shortcuts.map((key) => `<button data-list="${key}">${icon(business[key][1])}${business[key][0]}</button>`).join('')}</div></section>`
}

function taskBoard() {
  const rows = data.lists[filter]
  return `<section class="panel transport"><header>
    <h2>运输任务 <small>共 ${rows.length} 条</small></h2>
    <div class="tools">
      <div class="choices" role="group" aria-label="筛选运输任务">${Object.entries(taskFilters)
        .map(
          ([key, label]) =>
            `<button data-filter="${key}" aria-pressed="${filter === key}">${label}</button>`,
        )
        .join('')}</div>
      ${link('查看列表', `data-list="${filter}"`)}
    </div></header>
    ${records(filter, rows.slice(0, 12))}</section>`
}

function taskAlerts() {
  const groups = ['uncertain', 'failed']
    .map((key) => {
      const rows = data.lists[key]
      if (!rows.length) return ''
      return `<section class="alert-group">
      <button class="alert-count" data-list="${key}">
        <span class="dot ${statuses[key][1]}"></span>${taskFilters[key]}<strong>${rows.length}</strong>${icon('down')}
      </button>
      ${rows
        .slice(0, 2)
        .map(
          (task) => `<button class="alert-record" data-task="${task.no}">
        <span>${task.no}</span><span>${task.reason || '未提供原因'}</span>
      </button>`,
        )
        .join('')}
    </section>`
    })
    .join('')
  return `<section class="panel task-alerts"><header><h2>运输提醒</h2></header>
    <div class="alert-scroll">${groups || `<div class="clear">${icon('check')}暂无今日失败或状态未知的任务</div>`}</div>
  </section>`
}

function variantA() {
  return `${connectionPanel()}
    <div class="daily">
      ${metrics(todayMetrics)}
      <div class="tools"><small>更新于 <time id="businessTime">${clock(businessTime)}</time></small>
        <button id="businessRefresh" class="refresh">${icon('refresh')}刷新业务</button>
      </div>
    </div>
    <div class="lower">${taskBoard()}<div class="stack">${taskAlerts()}${shortcutsView()}</div></div>`
}
function variantB() {
  return `<div class="rail">${connectionPanel()}${attention()}${shortcutsView()}</div>
    <div class="dispatch">${metrics()}${transport()}<div class="charts">${trendChart()}${distribution()}</div></div>`
}
function variantC() {
  const overview = section === 'overview'
  const center = overview
    ? `<div class="charts">${trendChart()}${distribution()}</div>${transport()}`
    : `<section class="panel transport"><header><h2>${business[section][2]}</h2>${link('返回运输概览', 'data-metric="overview"')}</header>
     ${records(section, data.lists[section])}</section>`
  return `${connectionPanel()}<div class="by-business"><div class="rail">
    <button class="category ${overview ? 'chosen' : ''}" data-metric="overview">${icon('grid')}运输概览</button>
    ${metrics()}${attention()}</div><div class="focus">${center}</div></div>${shortcutsView()}`
}

function loadingView() {
  return `<div class="placeholder loading" role="status">${icon('loading')}正在加载</div>`
}
function render() {
  data = demoData(scene.value, variant)
  $('variant').textContent = `${variant} · ${variants[variant]}`
  const board = $('dashboard')
  if (scene.value === 'loading' || scene.value === 'error') {
    board.className = 'pending'
    board.innerHTML =
      connectionPanel() +
      `<section class="panel">${
        scene.value === 'loading'
          ? loadingView()
          : `<div class="placeholder red" role="alert">${icon('alert')}业务数据加载失败<button data-retry>重新加载</button></div>`
      }</section>`
  } else {
    board.className = variant
    board.innerHTML = { A: variantA, B: variantB, C: variantC }[variant]()
  }
}

let returnTo, origin
function openDialog(title, body, back = false) {
  if (!dialog.open) origin = document.activeElement
  dialog.innerHTML = `<div class="dialog-header"><h2 id="dialogTitle">${title}</h2>
     <button data-close class="icon-button" aria-label="关闭">${icon('close')}</button></div>
    <div class="dialog-body">${body}</div>
    <div class="dialog-footer">${back ? '<button data-back>返回列表</button>' : ''}<button data-close>关闭</button></div>`
  if (!dialog.open) dialog.showModal()
  dialog.querySelector('[data-close]').focus()
}
const details = (items) =>
  `<dl>${items.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>`
function showConnections() {
  returnTo = showConnections
  const group = (label, items) =>
    `<h3>${label}</h3>${items
      .map(
        (c) => `<button class="connection-row" data-system="${c.index}">
    ${icon(c.icon)}<strong>${c.name}</strong><span>${c.service}</span>${badge(c.status)}${icon('down')}</button>`,
      )
      .join('')}`
  openDialog(
    '全部连接',
    group('业务系统', data.connections.slice(0, 4)) + group('基础服务', data.connections.slice(4)),
  )
}
function showSystem(item) {
  const unknown = item.status === 'unknown'
  const checked = !['unconfigured', 'disabled'].includes(item.status)
  const message = {
    down: '连接异常，提交缴库申请可能受影响。请先核对缴库记录，避免重复提交。',
    warn: '连接不稳定，库房接收可能延迟，请核对接收记录。',
    up: item.index === 2 ? '服务端口可达，不代表认证或缴库申请成功。' : '最近一次连接检查正常。',
    unknown:
      scene.value === 'offline'
        ? '未能读取最新状态，以下为上次记录。'
        : '检查结果已过期，请刷新后再确认。',
    disabled: '此连接已停用。',
    unconfigured: '此连接未配置。',
  }[item.status]
  openDialog(
    item.name + '连接详情',
    `${details([
      ['连接状态', badge(item.status)],
      ['相关业务', item.service],
    ])}
    <p class="description">${message}</p>
    <details class="technical"><summary>检查详情</summary>${details([
      ['最近检查', checked ? clock(unknown ? 850 : refreshTime) : '—'],
      [
        '最近成功',
        checked ? (item.status === 'down' ? '14:26' : clock(unknown ? 850 : refreshTime)) : '—',
      ],
      ['检查耗时', checked ? ['23 ms', '41 ms', '—', '36 ms', '4 ms', '7 ms'][item.index] : '—'],
      ['连续失败', checked ? (item.status === 'down' ? 3 : 0) : '—'],
    ])}</details>`,
    Boolean(returnTo),
  )
}
function showList(key, day = 6) {
  const rows = day === 6 ? data.lists[key] : data.tasks.filter((t) => t.day === day)
  returnTo = () => showList(key, day)
  const overview = variant === 'A'
  const current = overview && ['all', 'running', 'uncertain'].includes(key)
  const title = overview && key === 'failed' ? '今日失败任务' : business[key][0]
  const scope = current ? '不限日期' : dayLabels[day]
  openDialog(`${title} <small>${scope}，共 ${rows.length} 条</small>`, records(key, rows))
}
function showTask(no) {
  const t = data.tasks.find((r) => r.no === no)
  openDialog(
    '运输任务详情',
    details([
      ['运输任务号', t.no],
      ['任务状态', badge(t.status)],
      ['生产订单号', t.order],
      ['AGV 编码', t.vehicle],
      ['起点', t.from],
      ['终点', t.to],
      ...(variant === 'A' ? [['更新时间', t.updatedTime]] : []),
      ['状态更新时间', t.statusUpdatedTime ?? `${dayLabels[t.day]} ${t.time}`],
      ['异常原因', t.reason || '—'],
    ]),
    Boolean(returnTo),
  )
}
dialog.addEventListener('close', () => {
  returnTo = null
  origin?.focus()
})
function updateLocation() {
  const url = new URL(location.href)
  url.searchParams.set('variant', variant)
  url.searchParams.set('scene', scene.value)
  try {
    history.replaceState(null, '', url)
  } catch {
    location.replace(url.href)
  } // 部分浏览器不允许 file: 页面用 History API 改查询参数
}
function resetView() {
  clearTimeout(refreshTimer)
  clearTimeout(businessTimer)
  filter = variant === 'A' ? 'running' : 'all'
  section = 'overview'
  refreshTime = 872
  businessTime = 872
  updateLocation()
  render()
  $('dashboard').scrollTop = 0
}
function switchVariant(step) {
  const keys = Object.keys(variants)
  variant = keys[(keys.indexOf(variant) + step + keys.length) % keys.length]
  resetView()
}
function retry() {
  scene.value = 'normal'
  resetView()
}

document.querySelectorAll('[data-icon]').forEach((el) => {
  el.innerHTML = icon(el.dataset.icon)
})
$('businessMenu').innerHTML = shortcuts
  .map(
    (key) =>
      `<button class="nav-item" data-list="${key}">${icon(business[key][1])}${business[key][0]}</button>`,
  )
  .join('')
$('collapse').onclick = () => {
  $('sidebar').hidden = !$('sidebar').hidden
  $('collapse').setAttribute('aria-expanded', String(!$('sidebar').hidden))
}
scene.onchange = resetView
document.addEventListener('keydown', (e) => {
  if (
    dialog.open ||
    e.altKey ||
    e.ctrlKey ||
    e.metaKey ||
    e.target.closest?.('input,textarea,select,[contenteditable]')
  )
    return
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    e.preventDefault()
    switchVariant(e.key === 'ArrowLeft' ? -1 : 1)
  }
})
document.addEventListener('click', (e) => {
  const btn = e.target.closest('button')
  if (!btn) return
  const d = btn.dataset
  if ('close' in d) return dialog.close()
  if ('back' in d) return returnTo()
  if (!dialog.open) returnTo = null
  if (d.step) return switchVariant(Number(d.step))
  if ('retry' in d) return retry()
  if ('connections' in d) return showConnections()
  if (d.system) return showSystem(data.connections[Number(d.system)])
  if (d.task) return showTask(d.task)
  if (d.day) return showList('done', Number(d.day))
  if (d.list) {
    if (scene.value === 'loading' || scene.value === 'error')
      return openDialog(
        business[d.list][0],
        scene.value === 'loading' ? loadingView() : empty('业务数据加载失败'),
      )
    return showList(d.list)
  }
  if (d.metric && variant !== 'C') return showList(d.metric)
  if (d.metric || d.filter) {
    if (d.metric) section = d.metric
    if (d.filter) filter = d.filter
    if (variant === 'A') document.querySelector('.transport').outerHTML = taskBoard()
    else render()
    document
      .querySelector(d.filter ? `[data-filter="${filter}"]` : `[data-metric="${section}"]`)
      ?.focus()
  }
  if (btn.id === 'businessRefresh') {
    btn.disabled = true
    btn.classList.add('busy')
    businessTimer = setTimeout(() => {
      $('businessTime').textContent = clock(++businessTime)
      btn.disabled = false
      btn.classList.remove('busy')
    }, 450)
  }
  if (btn.id === 'refresh') {
    btn.disabled = true
    btn.classList.add('busy')
    refreshTimer = setTimeout(() => {
      if (['stale', 'offline'].includes(scene.value)) {
        if (variant !== 'A') return retry()
        scene.value = 'normal'
        data = demoData(scene.value, variant)
        updateLocation()
        document.querySelector('.connections').outerHTML = connectionPanel()
        if (!dialog.open) $('refresh').focus()
        return
      }
      refreshTime++
      if ($('connectionTime')) $('connectionTime').textContent = clock(refreshTime)
      btn.disabled = false
      btn.classList.remove('busy')
    }, 450)
  }
})
render()
