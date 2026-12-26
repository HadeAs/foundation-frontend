/* 仅供本地评审。固定日期与完整的示例明细，不代表后端状态或统计口径。 */
globalThis.dashboardDemo = (() => {
  const systems = [
    ['MES 生产', 'factory', '生产订单与工序查询'],
    ['WMS 仓储', 'warehouse', '库房接收与待上架'],
    ['SAP 缴库', 'document', '缴库申请'],
    ['AGV 调度', 'truck', '运输任务下发'],
    ['数据库', 'database', '业务数据读取'],
    ['文件存储', 'box', '文件访问'],
  ]
  const statuses = {
    up: ['正常', 'good'],
    down: ['异常', 'bad'],
    warn: ['告警', 'warn'],
    unknown: ['未知', 'gray'],
    disabled: ['停用', 'gray'],
    unconfigured: ['未配置', 'gray'],
    running: ['执行中', 'teal'],
    done: ['已完成', 'good'],
    queued: ['排队中', 'gray'],
    accepted: ['已受理', 'blue'],
    failed: ['失败', 'bad'],
    dispatching: ['下发中', 'blue'],
    cancelled: ['已取消', 'gray'],
    uncertain: ['状态未知', 'warn'],
  }
  const business = {
    plan: ['生产计划单', 'calendar', '今日计划开工'],
    all: ['物流运输任务', 'truck'],
    warehouse: ['缴库成功记录', 'document', '今日缴库成功'],
    receiving: ['库房接收记录', 'warehouse', '今日库房接收'],
    running: ['执行中任务', 'truck', '当前执行中'],
    done: ['已完成任务', 'check', '今日运输完成'],
    failed: ['异常运输任务', 'alert', '当前异常任务'],
    uncertain: ['状态未知任务'],
    queued: ['排队中任务'],
    accepted: ['已受理任务'],
  }
  const shortcuts = ['plan', 'all', 'warehouse', 'receiving']
  const indicators = ['plan', 'running', 'done', 'warehouse', 'receiving', 'failed']
  const segments = ['running', 'queued', 'accepted', 'failed']
  const dayLabels = ['12/19', '12/20', '12/21', '12/22', '12/23', '12/24', '12/25']
  const routes = [
    ['一楼备料区', 'SMT 一线'],
    ['装配二线', '三楼接收区'],
    ['线边库 A 区', '总装一线'],
    ['SMT 二线', '缓存区 B'],
    ['三楼接驳点', '空箱回收区'],
    ['四楼暂存区', '线边库 B 区'],
  ]
  const locations = [
    ['1F-BL-01', 'SMT1-IN'],
    ['ASSY2-OUT', '3F-RCV-01'],
    ['LS-A-01', 'ASSY1-IN'],
    ['SMT2-OUT', 'BUF-B-02'],
    ['3F-JB-01', 'BOX-RTN'],
    ['4F-TMP-01', 'LS-B-03'],
  ]
  const problems = ['目标位置已占用', '调度系统未受理', '起点未检测到料箱']
  const number = (n) => String(n).padStart(3, '0')
  const clock = (minutes) =>
    `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`

  function demoData(scene, variant) {
    const empty = scene === 'empty'
    const issues = scene === 'issue'
    const overview = variant === 'A'
    const trend = empty ? Array(7).fill(0) : [76, 92, 82, 116, 101, 128, 86]
    const tasks = []
    for (let day = overview ? 6 : 0; day < 7; day++) {
      const orders = Array(trend[day]).fill('done')
      if (day === 6 && !empty) {
        for (const [status, count, step] of [
          ['running', 16, 3],
          ['queued', 6, 6],
          ['accepted', 4, 8],
          ['failed', issues ? 3 : 0, 10],
        ]) {
          for (let i = 0; i < count; i++)
            orders.splice(i * step + (status === 'running' ? 0 : 1), 0, status)
        }
        if (overview) orders.splice(3, 0, 'dispatching', 'cancelled')
      }
      let failure = 0
      orders.forEach((status, index) => {
        const serial = orders.length - index
        const points = overview ? locations : routes
        const [from, to] = points[(index + day) % points.length]
        const time = clock((day === 6 ? 871 : 1110) - index * (day === 6 ? 3 : 4))
        tasks.push({
          no: `YS2612${day + 19}${number(serial)}`,
          order: `0002612${day + 19}${number(Math.ceil(serial / 2))}`,
          day,
          from,
          to,
          time,
          status,
          vehicle: status === 'queued' ? '—' : `AGV-${number((index % 9) + 1)}`,
          reason: status === 'failed' ? problems[failure++] : '',
        })
      })
    }
    const make = (count, row) => Array.from({ length: empty ? 0 : count }, (_, i) => row(i))
    const lists = {
      plan: make(24, (i) => [
        `JH261225${number(i + 1)}`,
        `000261225${number(i + 1)}`,
        ['SMT 一线', '装配二线', '总装一线'][i % 3],
        40 + (i % 5) * 10,
        clock(480 + i * 25),
      ]),
      warehouse: make(32, (i) => [
        `JK261225${number(32 - i)}`,
        `51002${number(32 - i)}`,
        clock(862 - i * 10),
      ]),
      receiving: make(28, (i) => [
        `JS261225${number(28 - i)}`,
        `BOX-${number(28 - i)}`,
        clock(869 - i * 12),
      ]),
    }
    if (overview) {
      // A 版用跨日样例区分任务的更新时间、状态更新时间和完成时间。
      if (!empty) {
        const previous = (id, status, time, reason) => ({
          no: 'YS261224' + id,
          order: '000261224' + id,
          day: 5,
          time,
          status,
          reason,
          from: '3F-JB-01',
          to: 'BUF-B-02',
          vehicle: status === 'running' ? 'AGV-012' : '—',
        })
        tasks.push(previous('129', 'running', '23:58', ''))
        if (issues) {
          tasks.push(previous('130', 'uncertain', '23:55', '未收到调度回执'))
          tasks.push({
            ...previous('131', 'failed', '23:48', '任务下发失败'),
            updatedTime: '2026-12-25 14:30:00',
          })
        }
      }
      for (const task of tasks) {
        task.statusUpdatedTime = `2026-12-${task.day + 19} ${task.time}:00`
        task.updatedTime ??= task.statusUpdatedTime
      }
      tasks.sort((a, b) => b.updatedTime.localeCompare(a.updatedTime))
    }
    lists.all = overview ? tasks : tasks.filter((task) => task.day === 6)
    for (const key of [...segments, 'done', 'uncertain'])
      lists[key] = lists.all.filter(
        (task) => task.status === key && (key !== 'failed' || task.day === 6),
      )
    const connections = systems.map(([name, icon, service], i) => {
      let status = 'up'
      if (issues && i === 2) status = 'down'
      if (scene === 'mixed') status = ['up', 'warn', 'unconfigured', 'disabled', 'up', 'up'][i]
      if (scene === 'stale' || scene === 'offline') status = 'unknown'
      return { name, icon, service, status, index: i }
    })
    return { connections, trend, lists, tasks }
  }
  return { statuses, business, shortcuts, indicators, segments, dayLabels, clock, demoData }
})()
