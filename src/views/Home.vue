<script setup>
import { reactive, ref, onMounted, onUnmounted } from 'vue'
import LotteryCard from '../components/LotteryCard.vue'
import { groups, lotteries, appendHistory } from '../utils/lottery'

const SHAKE_GAP = 1500
const SHAKE_THRESHOLD = 25

const activeTab = ref('fc')
const state = reactive(
  Object.fromEntries(Object.keys(lotteries).map((id) => [id, null]))
)

function draw(id) {
  const ticket = lotteries[id]
  const data = ticket.generate()
  state[id] = data
  return {
    id: `${Date.now()}-${id}`,
    type: id,
    name: ticket.name,
    time: new Date().toLocaleString(),
    numbers: ticket.format(data)
  }
}

function random(id) {
  appendHistory([draw(id)])
}

function randomAll() {
  const group = groups.find((item) => item.id === activeTab.value)
  appendHistory(group.items.map(draw))
}

let lastX = 0
let lastY = 0
let lastZ = 0
let shakeTime = 0

function handleShake(event) {
  const acc = event.accelerationIncludingGravity
  if (!acc || acc.x == null || acc.y == null || acc.z == null) return

  const delta =
    Math.abs(acc.x - lastX) +
    Math.abs(acc.y - lastY) +
    Math.abs(acc.z - lastZ)

  if (delta > SHAKE_THRESHOLD && Date.now() - shakeTime > SHAKE_GAP) {
    shakeTime = Date.now()
    randomAll()
  }

  lastX = acc.x
  lastY = acc.y
  lastZ = acc.z
}

onMounted(() => {
  window.addEventListener('devicemotion', handleShake)
})

onUnmounted(() => {
  window.removeEventListener('devicemotion', handleShake)
})
</script>

<template>
  <div class="page">
    <h1 v-if="activeTab === 'fc'"><img src="../assets/logo-top.png" alt="logo" width="180" height="36"/></h1>
    <h1 v-if="activeTab === 'tc'"><img src="../assets/24142036jpil.png" alt="logo" width="180" height="52"/></h1>

    <van-tabs v-model:active="activeTab" swipeable>
      <van-tab
        v-for="group in groups"
        :key="group.id"
        :title="group.title"
        :name="group.id"
      >
        <div class="tab-content">
          <button class="btn" type="button" @click="randomAll">
            {{ group.action }}
          </button>

          <template v-for="id in group.items" :key="id">
            <LotteryCard
              v-if="state[id]"
              :title="lotteries[id].name"
              :numbers="lotteries[id].numbers(state[id])"
              :color-map="lotteries[id].colors"
              :pad="lotteries[id].pad"
            />
            <button class="mini-btn" type="button" @click="random(id)">
              机选{{ lotteries[id].name }}
            </button>
          </template>
        </div>
      </van-tab>
    </van-tabs>
  </div>
</template>

<style scoped>
.page {
  background: #f5f6fa;
  min-height: 100vh;
  padding-bottom: calc(60px + env(safe-area-inset-bottom));
  box-sizing: border-box;
}
h1 {
  margin: 0;
  padding: 16px 12px 4px;
  font-size: 22px;
  text-align: center;
}
.tab-content {
  padding: 12px;
}
.btn {
  width: 100%;
  padding: 14px;
  border-radius: 14px;
  border: none;
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: #fff;
  font-size: 16px;
  font-weight: bold;
}
.mini-btn {
  width: 100%;
  padding: 10px;
  margin: 6px 0 14px;
  border-radius: 10px;
  border: none;
  background: #fff;
  font-size: 14px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}
</style>
