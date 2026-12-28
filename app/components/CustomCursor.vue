<template>
  <div class="custom-cursor" :class="{ visible: cursorVisible }" aria-hidden="true">
    <div class="cursor-dot" :style="cursorStyle"></div>
    <div class="cursor-outline" :style="cursorOutlineStyle"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'

const cursorVisible = ref(false)
let animationFrame = 0
const cursorX = ref(0)
const cursorY = ref(0)
const outlineX = ref(0)
const outlineY = ref(0)
const isHovering = ref(false)

const cursorStyle = computed(() => ({
  left: `${cursorX.value}px`,
  top: `${cursorY.value}px`
}))

const cursorOutlineStyle = computed(() => ({
  left: `${outlineX.value}px`,
  top: `${outlineY.value}px`,
  width: isHovering.value ? '60px' : '40px',
  height: isHovering.value ? '60px' : '40px',
  borderColor: isHovering.value ? 'var(--color-accent-purple)' : 'var(--color-primary)',
  boxShadow: isHovering.value 
    ? '0 0 20px var(--color-primary-glow), inset 0 0 20px rgba(139, 92, 246, 0.2)'
    : '0 0 15px var(--color-primary-glow), inset 0 0 15px var(--color-primary-glow)'
}))

const handleMouseMove = (e: MouseEvent) => {
  if (!cursorVisible.value) {
    outlineX.value = e.clientX
    outlineY.value = e.clientY
  }
  cursorVisible.value = true
  cursorX.value = e.clientX
  cursorY.value = e.clientY
}

const handleMouseOver = (e: MouseEvent) => {
  if ((e.target as HTMLElement).closest('a, button, .service-card, .feature-card, .value-card, .contact-item, [role="button"], input, textarea, select')) {
    isHovering.value = true
  } else {
    isHovering.value = false
  }
}

// Плавное движение внешнего круга
const animateOutline = () => {
  outlineX.value += (cursorX.value - outlineX.value) * 0.15
  outlineY.value += (cursorY.value - outlineY.value) * 0.15
  animationFrame = requestAnimationFrame(animateOutline)
}

onMounted(() => {
  // Проверка на мобильные устройства
  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0
  
  if (!isTouchDevice && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseover', handleMouseOver)
    animateOutline()
    document.body.style.cursor = 'none'
  }
})

onUnmounted(() => {
  window.removeEventListener('mousemove', handleMouseMove)
  window.removeEventListener('mouseover', handleMouseOver)
  document.body.style.cursor = ''
  if (animationFrame) cancelAnimationFrame(animationFrame)
})
</script>

<style scoped>
.custom-cursor {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 99999;
  visibility: hidden;
}

.custom-cursor.visible { visibility: visible; }

.cursor-dot,
.cursor-outline {
  position: absolute;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  pointer-events: none;
}

.cursor-dot {
  width: 8px;
  height: 8px;
  background: var(--color-primary);
  box-shadow: 0 0 10px var(--color-primary-glow), 0 0 20px var(--color-primary-glow);
}

.cursor-outline {
  border: 2px solid var(--color-primary);
  box-shadow: 0 0 15px var(--color-primary-glow), inset 0 0 15px var(--color-primary-glow);
  transition: all 0.15s ease-out;
}

@media (max-width: 768px), (hover: none), (pointer: coarse), (prefers-reduced-motion: reduce) {
  .custom-cursor {
    display: none;
  }
}
</style>
