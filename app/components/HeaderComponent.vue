<template>
  <header ref="header" class="header" :class="{ 'header-scrolled': isScrolled, 'header-open': isMenuOpen }">
    <div class="header-container">
      <NuxtLink to="/" class="logo" @click="closeMenu">
        <div class="logo-row">
          <span class="logo-icon">✦</span>
          <span class="logo-text">AppWeb</span>
        </div>
        <span class="logo-sub">разработка сайтов и мобильных приложений</span>
      </NuxtLink>

      <nav id="primary-navigation" class="nav" aria-label="Основная навигация" :class="{ 'nav-open': isMenuOpen }">
        <NuxtLink v-for="item in sections" :key="item.id" :to="{ path: '/', hash: '#' + item.id }" custom v-slot="{ href, navigate }">
          <a :href="href" class="nav-link" :class="{ active: activeSection === item.id }"
            :aria-current="activeSection === item.id ? 'location' : undefined"
            @click="onNavClick($event, item.id, navigate)">{{ item.label }}</a>
        </NuxtLink>
        <button type="button" class="header-cta mobile-cta" @click="openContactModal">Оставить заявку</button>
      </nav>

      <button type="button" class="header-cta desktop-cta" @click="openContactModal">
        Оставить заявку
      </button>

      <button ref="menuButton" type="button" class="menu-toggle" @click="isMenuOpen = !isMenuOpen"
        :aria-label="isMenuOpen ? 'Закрыть меню' : 'Открыть меню'"
        :aria-expanded="isMenuOpen" aria-controls="primary-navigation" :class="{ active: isMenuOpen }">
        <span></span><span></span><span></span>
      </button>
    </div>

    <ContactModal v-model:model-value="isContactModalOpen" />
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue'

const sections = [
  { id: 'hero', label: 'Главная' },
  { id: 'services', label: 'Услуги' },
  { id: 'cases', label: 'Проекты' },
  { id: 'contact', label: 'Контакты' }
] as const

const route = useRoute()
const header = ref<HTMLElement | null>(null)
const menuButton = ref<HTMLButtonElement | null>(null)
const isMenuOpen = ref(false)
const isScrolled = ref(false)
const isContactModalOpen = ref(false)
const activeSection = ref<string | null>(route.path === '/' ? route.hash.slice(1) || 'hero' : null)
let frame = 0

const closeMenu = () => { isMenuOpen.value = false }
const openContactModal = () => {
  closeMenu()
  isContactModalOpen.value = true
}

function onNavClick(event: MouseEvent, id: string, navigate: (event?: MouseEvent) => unknown) {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return
  closeMenu()
  if (route.path === '/' && route.hash === '#' + id) {
    event.preventDefault()
    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    })
  } else {
    navigate(event)
  }
}

function updateScroll() {
  isScrolled.value = window.scrollY > 24
  if (route.path !== '/') {
    activeSection.value = route.path.startsWith('/services') || route.path === '/web' ? 'services' : null
    return
  }
  const cutoff = Math.max((header.value?.getBoundingClientRect().bottom ?? 80) + 32, window.innerHeight * 0.22)
  let current: string = 'hero'
  for (const item of sections) {
    const element = document.getElementById(item.id)
    if (element && element.getBoundingClientRect().top <= cutoff) current = item.id
  }
  activeSection.value = current
}

function scheduleUpdate() {
  if (frame) return
  frame = requestAnimationFrame(() => {
    frame = 0
    updateScroll()
  })
}

function onResize() {
  if (window.innerWidth > 1080) closeMenu()
  scheduleUpdate()
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && isMenuOpen.value) {
    closeMenu()
    menuButton.value?.focus()
  }
}

function onOutsideClick(event: PointerEvent) {
  if (isMenuOpen.value && event.target instanceof Node && !header.value?.contains(event.target)) closeMenu()
}

watch(() => route.fullPath, async () => {
  closeMenu()
  await nextTick()
  scheduleUpdate()
})

onMounted(() => {
  updateScroll()
  window.addEventListener('scroll', scheduleUpdate, { passive: true })
  window.addEventListener('resize', onResize, { passive: true })
  document.addEventListener('keydown', onKeydown)
  document.addEventListener('pointerdown', onOutsideClick)
})

onUnmounted(() => {
  window.removeEventListener('scroll', scheduleUpdate)
  window.removeEventListener('resize', onResize)
  document.removeEventListener('keydown', onKeydown)
  document.removeEventListener('pointerdown', onOutsideClick)
  if (frame) cancelAnimationFrame(frame)
})
</script>

<style scoped>
.header {
  position: fixed;
  inset: 0 0 auto;
  z-index: 1000;
  padding: 0.875rem 0;
  background: rgba(10, 10, 15, 0.82);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid transparent;
  transition: background 0.25s ease, border-color 0.25s ease;
}
.header-scrolled, .header-open {
  background: rgba(10, 10, 15, 0.96);
  border-bottom-color: var(--color-border);
}
.header-container {
  max-width: var(--container-max);
  margin: 0 auto;
  padding: 0 clamp(1rem, 3vw, 2rem);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1.25rem;
}
.logo {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-width: 0;
  flex-shrink: 0;
  font-size: 1.5rem;
  font-weight: 800;
  line-height: 1.15;
  text-decoration: none;
}
.logo-row { display: flex; gap: 0.5rem; }
.logo-icon { color: #00dc82; text-shadow: 0 0 20px rgba(0, 220, 130, 0.5); }
.logo-text {
  background: linear-gradient(135deg, #fff 40%, #00dc82);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.logo-sub {
  font-size: 0.6875rem;
  color: #00dc82;
  font-weight: 600;
  line-height: 1.4;
  margin-top: 0.25rem;
}
.nav { display: flex; align-items: center; gap: 0.25rem; }
.nav-link {
  position: relative;
  padding: 0.7rem 0.85rem;
  color: #c5c5ce;
  border-radius: 6px;
  font-weight: 600;
  font-size: 0.9375rem;
  white-space: nowrap;
  transition: color 0.2s, background 0.2s;
}
.nav-link:hover, .nav-link:focus-visible { color: #fff; background: rgba(255,255,255,0.05); }
.nav-link.active { color: #00dc82; background: rgba(0,220,130,0.08); }
.nav-link.active::after {
  content: '';
  position: absolute;
  bottom: 4px;
  left: 25%;
  right: 25%;
  height: 2px;
  border-radius: 2px;
  background: #00dc82;
}
.header-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 0.7rem 1.25rem;
  background: #00dc82;
  color: #0a0a0f;
  border-radius: 6px;
  font-weight: 700;
  font-size: 0.9375rem;
  white-space: nowrap;
  transition: background 0.2s, box-shadow 0.2s;
}
.header-cta:hover { background: #36e69f; box-shadow: 0 0 20px rgba(0,220,130,0.2); }
.menu-toggle, .mobile-cta { display: none; }
@media (max-width: 1080px) {
  .desktop-cta { display: none; }
  .menu-toggle {
    display: flex;
    flex: 0 0 44px;
    height: 44px;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 5px;
    border-radius: 6px;
    background: rgba(255,255,255,0.04);
    border: 1px solid var(--color-border);
  }
  .menu-toggle span {
    width: 20px;
    height: 2px;
    background: #fff;
    border-radius: 2px;
    transition: transform 0.2s, opacity 0.2s;
  }
  .menu-toggle.active span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
  .menu-toggle.active span:nth-child(2) { opacity: 0; }
  .menu-toggle.active span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }
  .nav {
    display: none;
    position: absolute;
    top: calc(100% + 1px);
    right: 0;
    left: 0;
    padding: 1rem clamp(1rem, 3vw, 2rem) 1.5rem;
    background: #101016;
    border-bottom: 1px solid var(--color-border);
    max-height: calc(100dvh - 84px);
    overflow-y: auto;
    box-shadow: 0 16px 32px rgba(0,0,0,0.3);
  }
  .nav-open { display: flex; flex-direction: column; align-items: stretch; gap: 0.375rem; }
  .nav-link { font-size: 1rem; padding: 0.875rem 1rem; min-height: 44px; }
  .nav-link.active::after { display: none; }
  .mobile-cta { display: inline-flex; margin-top: 0.5rem; }
  .logo { flex-shrink: 1; }
  .logo-sub { max-width: 225px; }
}
@media (max-width: 380px) {
  .header-container { gap: 0.75rem; }
  .logo { font-size: 1.25rem; }
  .logo-sub { font-size: 0.625rem; }
}
</style>
