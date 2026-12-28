<template>
  <div class="home-page">
    <!-- Hero Section -->
    <section id="hero" class="hero">
      <div class="hero-bg">
        <div class="hero-glow hero-glow-1"></div>
        <div class="hero-glow hero-glow-2"></div>
        <div class="hero-glow hero-glow-3"></div>
      </div>
      <div class="container">
        <div class="hero-content">
          <div class="hero-text">
            <div class="hero-badge">
              <span class="badge-dot"></span>Доступны для новых проектов</div>
            <h1 class="web-dev-hero-title hero-main-title">
              <span class="web-dev-accent">Разработка сайтов</span><br/>
              и мобильных приложений
            </h1>
            <p class="hero-lead web-dev-hero-subtitle">
              Создаём сайты и приложения для бизнеса. Фиксируем срок и бюджет в договоре, объясняем без терминов, поддерживаем после запуска.
            </p>
            <div class="hero-buttons">
              <NuxtLink :to="{ path: '/', hash: '#contact' }" class="btn-primary btn-project">
                Обсудить проект
              </NuxtLink>
              <NuxtLink :to="{ path: '/', hash: '#cases' }" class="btn-quiet">
                Смотреть работы
              </NuxtLink>
            </div>
          </div>
          <div class="hero-image">
            <div class="hero-image-glow"></div>
            <img :src="heroImage" width="1672" height="941" fetchpriority="high" alt="AppWeb — разработка сайтов и приложений" />
          </div>
        </div>
      </div>   
    </section>

    <!-- Hook Section (вынесен из hero) -->
    <section class="hero-hook-section">
      <div class="container">
        <div class="hero-hook">
          <p class="hero-hook-title">
            Сайты, которые приносят заявки, а не просто красиво выглядят
          </p>
          <p class="hero-lead web-dev-hero-subtitle">Делаем сайты, которые работают как часы, приносят деньги и не требуют круглосуточного присмотра.</p>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="features">
      <div class="container">
        <div class="section-header">
          <h2>Что вы получаете</h2>
          <p>Просто настраиваем всё, чтобы клиенты находили вас, доверяли и покупали</p>
        </div>
        <div class="features-grid">
          <div class="feature-card"
            v-for="feature in features" :key="feature.id">
            <div class="feature-icon">
              <svg v-if="feature.iconName === 'zap'" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" width="48" height="48"
                viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"
                stroke-linejoin="round">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
              <svg v-else-if="feature.iconName === 'target'" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" width="48" height="48"
                viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"
                stroke-linejoin="round">
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="12" r="6" />
                <circle cx="12" cy="12" r="2" />
              </svg>
              <svg v-else-if="feature.iconName === 'users'" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" width="48" height="48"
                viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"
                stroke-linejoin="round">
                <path d="M17 21v-2a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a1 1 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
              <svg v-else-if="feature.iconName === 'lightbulb'" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" width="48"
                height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"
                stroke-linecap="round" stroke-linejoin="round">
                <path
                  d="M15 14c.2-1 .7-1.7 1.5-2.5 1-1 1.5-2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
                <path d="M9 18h6" />
                <path d="M10 22h4" />
              </svg>
            </div>
            <h3>{{ feature.title }}</h3>
            <p>{{ feature.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Services Preview -->
    <section id="services" class="services-preview">
      <div class="container">
        <div class="section-header">
          <h2 class="web-dev-hero-title">Услуги и <span class="web-dev-accent">цены</span></h2>
          <p>Полный спектр цифровых решений</p>
        </div>
        <div class="services-hooks">
          <div class="service-hook" v-for="service in serviceCards" :key="service.id">
            <article class="service-hook-content">
              <h3 class="service-card-heading">
                <span class="service-card-name">{{ service.title }}</span>
                <span v-if="service.benefit" class="service-card-benefit">{{ service.benefit }}</span>
              </h3>
              <p class="service-hook-description">{{ service.description }}</p>
              <div v-if="service.anchor" class="service-hook-footer">
                <span class="service-anchor">{{ service.anchor }}</span>
              </div>
            </article>
          </div>
        </div>
        <div class="services-for-whom">
          <h3 class="web-dev-hero-title">Для кого? <span class="web-dev-accent">Для всех!</span></h3>
          <p class="web-dev-hero-subtitle">Для стартапов, среднего бизнеса и крупных компаний – работаем с любыми задачами и бюджетами</p>
        </div>

        <div class="section-footer">
          <NuxtLink :to="{ path: '/', hash: '#contact' }" class="btn-primary btn-project">Обсудить проект</NuxtLink>
        </div>
      </div>
    </section>

    <section id="cases" class="cases">
      <div class="container">
        <div class="section-header">
          <h2 class="web-dev-hero-title">Кейсы: <span class="web-dev-accent">результат</span></h2>
          <p>Примеры результатов нашей работы</p>
        </div>
        <div class="cases-grid">
          <article class="case-card">
            <span class="case-metric">3 недели</span>
            <h3>Сайт готов к запуску</h3>
            <p>Фиксируем срок в договоре: вы точно знаете дату, а мы отвечаем за результат</p>
          </article>
          <article class="case-card case-card--featured">
            <span class="case-metric">Мобильно</span>
            <h3>Заявки с телефона</h3>
            <p>После запуска приложения клиентам удобнее заказывать - конверсия выросла</p>
          </article>
          <article class="case-card">
            <span class="case-metric">100%</span>
            <h3>Управление личным кабинетом</h3>
            <p>Меняйте тексты, фото и цены через удобную админку — без разработчика и ожидания</p>
          </article>
        </div>
      </div>
    </section>

    <ContactBlock />
  </div>

  <ContactModal v-model:model-value="isContactModalOpen" />
</template>

<script setup lang="ts">
import { services as allServices } from '~/data/services'

const heroImage = useRuntimeConfig().app.baseURL + 'appweb-hero-transparent.webp'

const homepageCopy: Record<string, { title?: string; benefit: string; description: string; anchor?: string }> = {
  'web-development': {
    benefit: 'Сайт, который помогает продавать',
    description: 'Создаём быстрые сайты, где удобно выбирать, покупать и оставлять заявки. Заявки приходят в Telegram, а правки можно вносить самостоятельно.'
  },
  'mobile-apps': {
    benefit: 'Клиенты возвращаются за покупками',
    description: 'Разрабатываем приложения для iOS и Android с удобным заказом, оплатой и push-уведомлениями для повторных покупок.',
    anchor: 'iOS и Android — одна кодовая база'
  },
  'ui-ux-design': {
    title: 'UI/UX-дизайн',
    benefit: 'От интереса к заказу',
    description: 'Проектируем интерфейсы, в которых легко найти нужное, оформить заказ и оставить заявку. Проверяем логику на прототипе.'
  },
  'seo-marketing': {
    title: 'SEO-маркетинг',
    benefit: 'Больше клиентов из поиска',
    description: 'Оптимизируем сайт для Яндекса и Google, чтобы ваши товары и услуги находили заинтересованные покупатели.',
    anchor: 'Органический трафик без платы за клики'
  },
  'technical-support': {
    title: 'Техподдержка',
    benefit: 'Сайт под контролем',
    description: 'Следим за стабильностью сайта, обновляем его, делаем резервные копии и устраняем неполадки. Вы занимаетесь бизнесом.'
  },
  'consulting': {
    benefit: 'Понятный план вместо догадок',
    description: 'Анализируем ваши задачи, определяем приоритеты, сроки и бюджет. Вы понимаете, что делать дальше и за что платите.'
  }
}

const serviceCards = allServices.map(service => ({
  benefit: '',
  ...service,
  ...homepageCopy[service.slug]
}))


interface Feature {
  id: number
  iconName: string
  title: string
  description: string
}

const isContactModalOpen = ref(false)

const features: Feature[] = [
  {
    id: 1,
    iconName: 'zap',
    title: 'Быстрый запуск',
    description: 'Фиксируем дату запуска, срок в договоре и не сдвигаем дедлайн'
  },
  {
    id: 2,
    iconName: 'target',
    title: 'Оценка работы сайта',
    description: 'Проверяем на точность работы, даём рекомендации'
  },
  {
    id: 3,
    iconName: 'users',
    title: 'На связи в рабочее время',
    description: 'Поддержка после сдачи. Пишите - отвечаем в тот же день'
  },
  {
    id: 4,
    iconName: 'lightbulb',
    title: 'Макет за 5 дней',
    description: 'До строчки кода. Правки бесплатны на этапе разработки'
  }
]



definePageMeta({
  title: 'Разработка сайтов и приложений — AppWeb',
  scrollToTop: true
})

// useHead({
//   title: 'Разработка сайтов и приложений — AppWeb',
//   meta: [
//     { name: 'description', content: 'Сайты и мобильные приложения под ключ: прототип за 5 дней, запуск от 3 недель, поддержка после сдачи. Портфолио и цены на сайте' },
//     { name: 'keywords', content: 'разработка сайтов, мобильные приложения, веб-разработка, приложения под ключ, поддержка после запуска' },
//     { property: 'og:title', content: 'Разработка сайтов и приложений — AppWeb' },
//     { property: 'og:description', content: 'Сайты и мобильные приложения под ключ: прототип за 5 дней, запуск от 3 недель, поддержка после сдачи.' },
//     { property: 'og:type', content: 'website' }
//   ],
//   script: [
//     {
//       innerHTML: `try{if('scrollRestoration'in history)history.scrollRestoration='manual';window.scrollTo(0,0)}catch(e){}`,
//       type: 'text/javascript'
//     }
//   ]
// })
</script>

<style scoped>
.home-page {
  --section-space: clamp(3.5rem, 6vw, 5.5rem);
  position: relative;
}
.hero {
  position: relative;
  display: flex;
  align-items: center;
  min-height: clamp(480px, 70vh, 700px);
  padding: clamp(7.5rem, 12vw, 10rem) 0 clamp(2.5rem, 5vw, 4.5rem);
  overflow: clip;
}
.hero-bg { position: absolute; inset: 0; pointer-events: none; }
.hero-glow { position: absolute; border-radius: 50%; filter: blur(110px); }
.hero-glow-1 { width: 600px; height: 600px; top: -300px; right: -120px; background: rgba(0, 220, 130, 0.12); }
.hero-glow-2 { width: 470px; height: 470px; bottom: -200px; left: -180px; background: rgba(139, 92, 246, 0.07); }
.hero-glow-3 { display: none; }
.hero > .container { width: 100%; }
.hero-content {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: clamp(1.5rem, 4vw, 3.5rem);
  align-items: center;
}
.hero-text, .hero-image { min-width: 0; }
.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  font-weight: 500;
  color: #b8bec6;
  margin-bottom: 1rem;
}
.badge-dot { flex: 0 0 8px; height: 8px; border-radius: 50%; background: #00dc82; box-shadow: 0 0 8px rgba(0,220,130,0.5); }
.hero-main-title {
  font-size: clamp(2.1rem, 4.35vw, 3.75rem);
  font-weight: 800;
  line-height: 1.12;
  letter-spacing: -0.035em;
  margin: 0 0 1.25rem;
  text-wrap: balance;
}
.web-dev-accent { color: #00dc82; }
.hero-lead.web-dev-hero-subtitle {
  max-width: 58ch;
  font-size: clamp(1rem, 1.4vw, 1.125rem);
  line-height: 1.65;
  color: #c0c2ca;
  margin: 0 0 1.75rem;
}
.hero-image { position: relative; display: grid; place-items: center; }
.hero-image-glow {
  position: absolute;
  inset: 4%;
  background: radial-gradient(ellipse, rgba(0,220,130,0.16), transparent 70%);
  filter: blur(24px);
  pointer-events: none;
}
.hero-image img { position: relative; width: 100%; height: auto; object-fit: contain; }
.hero-buttons { display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem; }
.btn-project, .btn-quiet {
  min-height: 48px;
  padding: 0.8rem 1.35rem;
  border-radius: 6px;
  font-size: 0.9375rem;
  font-weight: 700;
  line-height: 1.4;
  text-align: center;
}
.btn-project {
  background: #00dc82;
  color: #0a0a0f;
  box-shadow: 0 4px 18px rgba(0,220,130,0.15);
}
.btn-project::before { display: none; }
.btn-project:hover { background: #36e69f; color: #0a0a0f; transform: translateY(-2px); box-shadow: 0 6px 24px rgba(0,220,130,0.25); }
.btn-quiet { display: inline-flex; justify-content: center; align-items: center; border: 1px solid #353c40; color: #f5f5f7; transition: border-color 0.2s, background 0.2s; }
.btn-quiet:hover { border-color: #00dc82; background: rgba(0,220,130,0.06); color: #fff; }
.hero-hook-section { padding: 0 0 var(--section-space); }
.hero-hook { max-width: 52rem; text-align: center; margin: 0 auto; }
.hero-hook-title { font-size: clamp(1.375rem, 2.7vw, 2.125rem); font-weight: 700; line-height: 1.25; letter-spacing: -0.02em; text-wrap: balance; margin-bottom: 0.75rem; }
.hero-hook .hero-lead { margin: 0 auto; text-wrap: balance; }
.features, .services-preview, .cases { padding: var(--section-space) 0 0; }
.features { padding-top: 0; }
.section-header { text-align: left; margin-bottom: clamp(1.5rem, 3vw, 2.5rem); }
.section-header h2 { font-size: clamp(1.875rem, 3.6vw, 3rem); font-weight: 800; line-height: 1.18; letter-spacing: -0.025em; margin-bottom: 0.625rem; }
.section-header p { font-size: 1rem; line-height: 1.6; color: #b8bec6; max-width: 65ch; margin: 0; }
.features-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1rem; }
.feature-card {
  position: relative;
  background: #15151c;
  border: 1px solid #292931;
  border-radius: 14px;
  padding: clamp(1.125rem, 2vw, 1.5rem);
  text-align: left;
  transition: border-color 0.2s, background 0.2s;
}
.feature-card:hover { border-color: rgba(0,220,130,0.35); background: #191a20; transform: none; box-shadow: none; }
.feature-icon { display: grid; place-items: center; width: 48px; height: 48px; padding: 0; margin: 0 0 1rem; border-radius: 10px; color: #00dc82; background: rgba(0,220,130,0.09); }
.feature-icon svg { width: 28px; height: 28px; }
.feature-card h3 { font-size: 1.125rem; line-height: 1.35; margin-bottom: 0.5rem; font-weight: 700; }
.feature-card p { color: #c5c7cf; font-size: 1rem; line-height: 1.6; }
.services-hooks { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; }
.service-hook { min-width: 0; }
.service-hook-content {
  display: flex;
  flex-direction: column;
  height: 100%;
  gap: 1rem;
  padding: clamp(1.25rem, 2.5vw, 2rem);
  border: 1px solid #292931;
  background: #15151c;
  border-radius: 14px;
  color: var(--color-text);
}

.service-card-heading {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  margin: 0;
  line-height: 1.22;
  letter-spacing: -0.02em;
}
.service-card-name {
  color: #00dc82;
  font-size: clamp(1.125rem, 2vw, 1.375rem);
  font-weight: 700;
}
.service-card-benefit {
  color: #f5f5f7;
  font-size: clamp(1.5rem, 2.7vw, 2rem);
  font-weight: 700;
  text-wrap: balance;
}
.web-dev-hero-subtitle { color: #babcc5; font-size: 1.0625rem; line-height: 1.6; }
.service-hook-description {
  color: #dddfe6;
  font-size: clamp(1.125rem, 1.6vw, 1.25rem);
  line-height: 1.6;
  max-width: 52ch;
  margin: 0 0 0.25rem;
}
.service-hook-footer {
  display: flex;
  align-items: center;
  margin-top: auto;
  border-top: 1px solid #303038;
  padding-top: 1rem;
}
.service-anchor { color: #00dc82; font-weight: 600; font-size: 1rem; line-height: 1.45; }
.services-for-whom { margin-top: 2rem; }
.services-for-whom h3 { font-size: clamp(1.375rem, 2.5vw, 1.75rem); line-height: 1.25; margin-bottom: 0.5rem; }
.section-footer { margin-top: 1.5rem; }
.cases { padding-bottom: var(--section-space); }
.cases-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; }
.case-card { background: #15151c; border: 1px solid #292931; border-radius: 14px; padding: clamp(1.25rem, 2.5vw, 2rem); text-align: left; min-width: 0; }
.case-card--featured { border-color: rgba(0,220,130,0.5); }
.case-metric { display: block; color: #00dc82; font-size: clamp(1.5rem, 3vw, 2.25rem); font-weight: 800; line-height: 1.15; margin-bottom: 0.75rem; overflow-wrap: anywhere; }
.case-card h3 { font-size: 1.125rem; line-height: 1.35; margin-bottom: 0.5rem; }
.case-card p { font-size: 1rem; color: #c5c7cf; line-height: 1.6; }
@media (max-width: 960px) {
  .features-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 760px) {
  .hero { min-height: 0; padding: 6.5rem 0 2.5rem; }
  .hero-content { grid-template-columns: 1fr; gap: 1.5rem; }
  .hero-image { max-width: 540px; width: 100%; margin: 0 auto; }
  .hero-main-title { font-size: clamp(2rem, 6vw, 3.125rem); text-wrap: initial; }
  .hero-main-title br { display: initial; }
  .hero-hook { text-align: left; }
  .hero-hook .hero-lead { margin: 0; text-wrap: initial; }
  .hero-hook-title { text-wrap: initial; }
  .services-hooks, .cases-grid { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 480px) {
  .features-grid { grid-template-columns: minmax(0, 1fr); }
  .hero-buttons { align-items: stretch; flex-direction: column; }
  .hero-buttons a { width: 100%; }
  .hero-badge { font-size: 0.8125rem; }
}
@media (prefers-reduced-motion: reduce) {
  .btn-project, .btn-quiet, .feature-card { transition: none; }
  .btn-project:hover { transform: none; }
}
</style>
