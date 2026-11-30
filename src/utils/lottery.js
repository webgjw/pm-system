import { ref } from 'vue'

const HISTORY_KEY = 'lottery_history'
const HISTORY_LIMIT = 50

const RED = '#f56c6c'
const BLUE = '#409eff'
const ORANGE = '#e6a23c'
const GREEN = '#67c23a'
const PURPLE = '#722ed1'
const GRAY = '#909399'
const VIOLET = '#b37feb'

function shuffleRange(min, max) {
  const pool = Array.from({ length: max - min + 1 }, (_, i) => i + min)
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    const current = pool[i]
    pool[i] = pool[j]
    pool[j] = current
  }
  return pool
}

function pickUnique(count, min, max) {
  return shuffleRange(min, max)
    .slice(0, count)
    .sort((a, b) => a - b)
}

function pickDigits(count) {
  return Array.from({ length: count }, () => Math.floor(Math.random() * 10))
}

function padList(list) {
  return list.map((n) => String(n).padStart(2, '0')).join(' ')
}

export const lotteries = {
  ssq: {
    name: '双色球',
    pad: true,
    colors: [RED, RED, RED, RED, RED, RED, BLUE],
    generate: () => ({
      red: pickUnique(6, 1, 33),
      blue: pickUnique(1, 1, 16)
    }),
    numbers: (data) => [...data.red, ...data.blue],
    format: (data) => `${padList(data.red)} + ${padList(data.blue)}`
  },
  kl8: {
    name: '快乐8',
    pad: true,
    colors: Array(10).fill(PURPLE),
    generate: () => pickUnique(10, 1, 80),
    numbers: (data) => data,
    format: padList
  },
  fc3d: {
    name: '福彩3D',
    pad: false,
    colors: Array(3).fill(ORANGE),
    generate: () => pickDigits(3),
    numbers: (data) => data,
    format: (data) => data.join(' ')
  },
  qlc: {
    name: '七乐彩',
    pad: true,
    colors: [GREEN, GREEN, GREEN, GREEN, GREEN, GREEN, GREEN, RED],
    generate() {
      const drawn = shuffleRange(1, 30)
      return {
        main: drawn.slice(0, 7).sort((a, b) => a - b),
        special: [drawn[7]]
      }
    },
    numbers: (data) => [...data.main, ...data.special],
    format: (data) => `${padList(data.main)} + ${padList(data.special)}`
  },
  dlt: {
    name: '大乐透',
    pad: true,
    colors: [ORANGE, ORANGE, ORANGE, ORANGE, ORANGE, GREEN, GREEN],
    generate: () => ({
      front: pickUnique(5, 1, 35),
      back: pickUnique(2, 1, 12)
    }),
    numbers: (data) => [...data.front, ...data.back],
    format: (data) => `${padList(data.front)} + ${padList(data.back)}`
  },
  pl3: {
    name: '排列三',
    pad: false,
    colors: Array(3).fill(BLUE),
    generate: () => pickDigits(3),
    numbers: (data) => data,
    format: (data) => data.join(' ')
  },
  pl5: {
    name: '排列五',
    pad: false,
    colors: Array(5).fill(GRAY),
    generate: () => pickDigits(5),
    numbers: (data) => data,
    format: (data) => data.join(' ')
  },
  qxc: {
    name: '七星彩',
    pad: false,
    colors: [VIOLET, VIOLET, VIOLET, VIOLET, VIOLET, VIOLET, ORANGE],
    generate: () => [...pickDigits(6), Math.floor(Math.random() * 15)],
    numbers: (data) => data,
    format: (data) => data.join(' ')
  }
}

export const groups = [
  {
    id: 'fc',
    title: '福利彩票',
    action: '一键机选福彩',
    items: ['ssq', 'kl8', 'fc3d', 'qlc']
  },
  {
    id: 'tc',
    title: '体育彩票',
    action: '一键机选体彩',
    items: ['dlt', 'pl3', 'pl5', 'qxc']
  }
]

function readHistory() {
  try {
    const raw = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]')
    return Array.isArray(raw) ? raw : []
  } catch {
    return []
  }
}

export const history = ref(readHistory())

export function typeName(item) {
  return item.name || lotteries[item.type]?.name || item.type
}

export function appendHistory(records) {
  history.value = [...records, ...history.value].slice(0, HISTORY_LIMIT)
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history.value))
}
