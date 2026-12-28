import type { RouterConfig } from '@nuxt/schema'

export default {
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) {
      const headerHeight = document.querySelector('.header')?.getBoundingClientRect().height ?? 80
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      return {
        el: to.hash,
        top: headerHeight + 16,
        behavior: reducedMotion ? 'instant' : 'smooth'
      }
    }
    return { top: 0, left: 0, behavior: 'instant' }
  }
} satisfies RouterConfig
