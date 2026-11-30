<script setup>
import { ref, watch, onUnmounted } from 'vue'

const props = defineProps({
  value: {
    type: Number,
    required: true
  },
  pad: {
    type: Boolean,
    default: false
  }
})

const show = ref(0)
let timer = 0

watch(
  () => props.value,
  (val) => {
    window.clearInterval(timer)
    let current = 0
    const step = Math.max(1, Math.ceil(val / 12))
    timer = window.setInterval(() => {
      current = Math.min(val, current + step)
      show.value = current
      if (current >= val) window.clearInterval(timer)
    }, 30)
  },
  { immediate: true }
)

onUnmounted(() => {
  window.clearInterval(timer)
})

function text(n) {
  return props.pad ? String(n).padStart(2, '0') : String(n)
}
</script>

<template>
  <span class="ball">
    {{ text(show) }}
  </span>
</template>

<style scoped>
.ball {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  color: #fff;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
}
</style>
