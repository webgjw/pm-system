import { lotteries } from './lottery'

export const genSSQ = lotteries.ssq.generate
export const genDLT = lotteries.dlt.generate
export const genKL8 = lotteries.kl8.generate
export const genFC3D = lotteries.fc3d.generate
export const genQLC = lotteries.qlc.generate
export const genPL3 = lotteries.pl3.generate
export const genPL5 = lotteries.pl5.generate
export const genQXC = lotteries.qxc.generate

export function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export function uniqueRandomList(count, min, max) {
  const pool = Array.from({ length: max - min + 1 }, (_, i) => i + min)
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    const current = pool[i]
    pool[i] = pool[j]
    pool[j] = current
  }
  return pool.slice(0, count).sort((a, b) => a - b)
}
