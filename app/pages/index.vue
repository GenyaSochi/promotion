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
            <img src="/appweb-hero-transparent.webp" alt="AppWeb — разработка сайтов и приложений" />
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
    <section ref="featuresSectionRef" class="features">
      <div class="container">
        <div class="section-header">
          <h2>Что вы получаете</h2>
          <p>Просто настраиваем всё, чтобы клиенты находили вас, доверяли и покупали</p>
        </div>
        <TransitionGroup v-if="featuresVisible" appear name="feature" tag="div" class="features-grid">
          <div class="feature-card" :style="{ '--delay': `${(feature.id - 1) * 150}ms` }"
            v-for="feature in features" :key="feature.id">
            <div class="gradient-border"></div>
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
        </TransitionGroup>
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
          <div class="service-hook" v-for="(service, index) in allServices" :key="service.id">
            <NuxtLink :to="getServicePath(service)" class="service-hook-link">
              <h3 v-if="service.showTitle" class="service-hook-title" :class="{ 'service-hook-title--mobile-apps': service.slug === 'mobile-apps' }">
                <span class="gradient-text">{{ service.title }}</span>
              </h3>
              <p class="service-hook-description">{{ service.description }}</p>
              <div v-if="service.slug === 'web-development'" class="web-dev-block web-dev-hero">
                <p class="web-dev-hero-title">
                  <span class="web-dev-accent">Веб-разработка</span> —<br/>
                  сайты, которые <span class="web-dev-accent">продают</span>.<br/>
                  Точка.
                </p>
                <p class="web-dev-hero-subtitle">
                  Проектируем структуру, где нет случайных элементов.<br/>
                  Идеально на телефонах, планшетах, даже на холодильнике с экраном: будет летать.
                  <br>
                  Конверсия в плюс. Скорость загрузки меньше секунды. Заявки идут.
                </p>
              </div>
              <div v-if="service.slug === 'mobile-apps'" class="web-dev-block">
                <div class="web-dev-hero">
                  <p class="web-dev-hero-title">
                    <span class="web-dev-accent">Мобильные приложения</span> —<br/>
                    клиенты, которые <span class="web-dev-accent">возвращаются</span>.<br/>
                    Сами.
                  </p>
                  <p class="web-dev-hero-subtitle">
                    Продажи через мобильный сайт низкие: оформлять заказ неудобно, клиенты уходят.<br>
                    Push вместо СМС, бонусы вместо разовых скидок – приложение само напоминает о вас.<br/>
                    iOS и Android из одной кодовой базы. Заказ в два тапа – от иконки до оплаты.
                  </p>
                </div>
              </div>
              <div v-if="service.slug === 'ui-ux-design'" class="web-dev-block">
                <div class="web-dev-hero web-dev-hero--ui-ux-shift">
                  <p class="web-dev-hero-title">
                    <span class="web-dev-accent">UI/UX-дизайн</span> —<br/>
                    интерфейсы, где <span class="web-dev-accent">всё понятно</span>.<br/>
                    С первого экрана.
                  </p>
                  <p class="web-dev-hero-subtitle">
                    Клиенты заходят и не понимают, куда нажать – и уходят, так и не оформив заказ?<br/>
                    Дизайн делали «для красоты», а конверсия ниже плинтуса – кнопку «Купить» никто не находит?<br/>
                    На телефоне всё съезжает, кнопки крошечные, приходится зумить, как карту метро.                    
                  </p>
                </div>

                
              </div>
              <div v-if="service.slug === 'seo-marketing'" class="web-dev-block">
                <div class="web-dev-hero">
                  <p class="web-dev-hero-title">
                    <span class="web-dev-accent">SEO-маркетинг</span> — трафик, который приходит <span class="web-dev-accent">бесплатно</span>.<br/>
                    И остаётся.
                  </p>
                  <p class="web-dev-hero-subtitle">
                    Вы платите за каждый клик в рекламе, а органика стоит на месте – как будто её и нет?<br/>
                    Конкуренты в ТОПе и получают трафик бесплатно, а ваш сайт прячется на 5-й странице – там его не найдёт даже ваша мама?<br/>
                    Клиенты ищут ваш товар напрямую, но находят соседа по рынку – и уходят к нему?
                  </p>
                </div>

                
              </div>
              <div v-if="service.slug === 'technical-support'" class="web-dev-block">
                <div class="web-dev-hero">
                  <p class="web-dev-hero-title">
                    <span class="web-dev-accent">Техподдержка</span> —<br/>
                    это когда сайт работает всегда, <span class="web-dev-accent">когда нужно</span>.<br/>
                    Без паники.
                  </p>
                  <p class="web-dev-hero-subtitle">
                    Сайт падает именно в час пик – когда вы запустили рекламу и клиенты готовы покупать?<br/>
                    Вы узнаёте о проблеме от клиентов, а не от своей команды? «Ваш сайт не работает» – сообщение, которое бьёт по репутации.<br/>
                    Разработчик отвечает через сутки – или вообще пропал, и вы не знаете, кому звонить?
                  </p>
                </div>

                
              </div>
              <div v-if="service.slug === 'consulting'" class="web-dev-block">
                <div class="web-dev-hero">
                  <p class="web-dev-hero-title">
                    Консалтинг —<br/>
                    решения на <span class="web-dev-accent">цифрах</span>, а не на догадках.<br/>
                    Спокойно.
                  </p>
                  <p class="web-dev-hero-subtitle">
                    Вы тратите на разработку в несколько раз больше, чем планировали – а результат не оправдывает вложений?<br/>
                    Нанимаете подрядчиков, но каждый тянет в свою сторону, и вы не понимаете, кто за что отвечает?<br/>
                    Сайт переделывали уже дважды, но до сих пор не уверены, что работает как надо?
                  </p>
                </div>


              </div>
              <p v-if="service.anchor" class="service-anchor">{{ service.anchor }}</p>
            </NuxtLink>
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
          <p>Три цифры, которые говорят лучше слов</p>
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
import { services as allServices, getServicePath } from '~/data/services'

interface Feature {
  id: number
  iconName: string
  title: string
  description: string
}

const isContactModalOpen = ref(false)

const featuresSectionRef = ref<HTMLElement | null>(null)
const featuresVisible = ref(false)
let featuresScrollHandler: (() => void) | null = null

onMounted(() => {
  const checkFeaturesVisible = () => {
    if (!featuresSectionRef.value || featuresVisible.value) return
    const rect = featuresSectionRef.value.getBoundingClientRect()
    const windowHeight = window.innerHeight
    if (rect.top < windowHeight * 0.8) {
      featuresVisible.value = true
      window.removeEventListener('scroll', featuresScrollHandler!)
      featuresScrollHandler = null
    }
  }

  featuresScrollHandler = () => checkFeaturesVisible()
  window.addEventListener('scroll', featuresScrollHandler, { passive: true })
  checkFeaturesVisible()
})

onUnmounted(() => {
  if (featuresScrollHandler) window.removeEventListener('scroll', featuresScrollHandler)
})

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
.stars {
  display: block;
  width: 100%;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--color-primary), transparent);
  margin: 14px auto;
  max-width: 60%;
  opacity: 0.3;
  animation: stars-glow 4s ease-in-out infinite;
}

@keyframes stars-glow {
  0%, 100% {
    opacity: 0.3;
    box-shadow: none;
  }
  50% {
    opacity: 1;
    box-shadow: 0 0 12px var(--color-primary-glow);
  }
}
.press {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: linear-gradient(135deg, #00dc82 0%, #00dc82 100%);
  color: #0a0a0f;
  padding: 8px 20px;
  border-radius: 999px;
  border: none;
  font-weight: 700;
  font-size: 0.9rem;
  cursor: none;
  transition: all 0.3s ease;
  box-shadow: 0 2px 12px rgba(0, 220, 130, 0.3);
  position: relative;
  overflow: hidden;
}

.press::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
  transition: left 0.5s ease;
}

.press:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 24px rgba(0, 220, 130, 0.5), 0 0 40px rgba(0, 220, 130, 0.2);
}

.press:hover::before {
  left: 100%;
}

.press:active {
  transform: translateY(0);
}

.home-page {
  min-height: 100vh;
  position: relative;
  z-index: 1;
}

/* Hero Section */
.hero {
  min-height: 80vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: visible;
  padding: 100px 3rem 0px;
  box-sizing: border-box;
}

.hero-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.hero-glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(120px);
  opacity: 0.5;
}

.hero-glow-1 {
  width: 600px;
  height: 600px;
  background: rgba(0, 220, 130, 0.15);
  top: -200px;
  right: -100px;
  animation: float 8s ease-in-out infinite;
}

.hero-glow-2 {
  width: 500px;
  height: 500px;
  background: rgba(139, 92, 246, 0.12);
  bottom: 40px;
  left: -100px;
  animation: float 10s ease-in-out infinite reverse;
}

.hero-glow-3 {
  width: 400px;
  height: 400px;
  background: rgba(236, 72, 153, 0.1);
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  animation: pulse 6s ease-in-out infinite;
}

.hero-content {
  position: relative;
  z-index: 10;
  max-width: 1400px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 53fr 47fr;
  gap: 24px;
  align-items: center;
  text-align: left;
}

.hero-text {
  min-width: 0;
}

.hero-image {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero-image-glow {
  position: absolute;
  inset: -10%;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(0, 220, 130, 0.35) 0%, rgba(0, 220, 130, 0.08) 45%, transparent 70%);
  filter: blur(40px);
  pointer-events: none;
  z-index: 0;
}

.hero-image img {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 1200px;
  height: auto;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
  -webkit-mask-image: radial-gradient(ellipse 95% 90% at 50% 52%, #000 25%, rgba(0,0,0,0.75) 50%, rgba(0,0,0,0.3) 72%, transparent 92%);
  mask-image: radial-gradient(ellipse 95% 90% at 50% 52%, #000 25%, rgba(0,0,0,0.75) 50%, rgba(0,0,0,0.3) 72%, transparent 92%);
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  font-size: 0.95rem;
  font-weight: 500;
  line-height: 1.6;
  color: #B8BEC6;
  margin-bottom: var(--spacing-xl);
  letter-spacing: 0.02em;
}

.badge-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #00dc82;
  box-shadow: 0 0 8px rgba(0, 220, 130, 0.6);
  animation: badge-pulse 2s ease-in-out infinite;
}

@keyframes badge-pulse {
  0%, 100% { opacity: 1; box-shadow: 0 0 8px rgba(0, 220, 130, 0.6); }
  50% { opacity: 0.6; box-shadow: 0 0 4px rgba(0, 220, 130, 0.3); }
}

.hero-badge-accent {
  background: linear-gradient(135deg, #00dc82 0%, #00dc82 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  color: #00dc82;
}

.hero h1 {
  font-size: clamp(2.75rem, 6.5vw, 5rem);
  font-weight: 800;
  line-height: 1.1;
  margin-bottom: var(--spacing-lg);
  letter-spacing: -0.01em;
  color: #ffffff !important;
}

.hero h1.hero-main-title {
  font-size: clamp(36px, 4.5vw, 64px);
  line-height: 1.08;
  letter-spacing: -0.02em;
}

.hero-description {
  font-size: 1.375rem;
  color: #cccccc !important;
  line-height: 1.8;
  margin-bottom: var(--spacing-2xl);
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;
}

.hero-content .hero-lead {
  max-width: 760px;
  margin-bottom: 36px;
}

.hero-hook {
  max-width: 100%;
  margin: 0 0 var(--spacing-xl);
  text-align: left;
}

.hero-hook-section {
  /* padding: var(--spacing-3xl) 0 var(--spacing-xl); */
  position: relative;
  z-index: 1;
}

.hero-hook-section .hero-hook {
  max-width: 900px;
  margin: 0 auto;
  text-align: center;
}


/* Три отдельные карточки диагностики */
.hero-diagnosis-cards {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  align-items: start;
  gap: var(--spacing-xl);
  margin: var(--spacing-2xl) auto;
  max-width: 100%;
  position: relative;
  z-index: 1;
  overflow: visible;
}

.hero-diagnosis-card {
  position: relative;
  background: #15151C;
  border: 1px solid #25252E;
  border-radius: var(--radius-xl);
  padding: var(--spacing-xl);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  transition: background var(--transition-normal), transform var(--transition-normal), box-shadow var(--transition-normal), border-color var(--transition-normal);
}

.hero-diagnosis-card::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: var(--radius-xl);
  padding: 1px;
  background: linear-gradient(135deg,
      #00DC82,
      #A1A1AA,
      #00DC82);
  background-size: 300% 300%;
  -webkit-mask:
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  mask:
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  animation: gradient-rotate 6s linear infinite;
  opacity: 0.4;
  pointer-events: none;
}

.hero-diagnosis-card:hover::before {
  opacity: 0.8;
}

.hero-diagnosis-card:hover {
  background: rgba(255, 255, 255, 0.04);
  transform: translateY(-6px);
  box-shadow: 0 16px 48px rgba(0, 0, 0, 0.4);
}

.hero-diagnosis-card-glow {
  position: absolute;
  top: -40%;
  left: 50%;
  transform: translateX(-50%);
  width: 300px;
  height: 300px;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.15;
  pointer-events: none;
}

.hero-diagnosis-card--timer .hero-diagnosis-card-glow {
  background: var(--color-primary);
}

.hero-diagnosis-card--timer {
  border-color: transparent;
  background: transparent;
  overflow: visible;
  grid-column: 1;
  align-self: center;
}

.hero-diagnosis-card--timer::before {
  display: none;
}

.hero-diagnosis-card--timer .hero-diagnosis-card-glow {
  display: none;
}

.hero-diagnosis-card--timer:hover {
  border-color: transparent;
  background: transparent;
  box-shadow: none;
  transform: none;
}

.hero-hook-title {
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  font-size: clamp(1.5rem, 3.5vw, 2.25rem);
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: -0.01em;
  color: #fff;
  max-width: 900px;
  text-wrap: balance;
  text-align: center;
  margin: 0 auto 24px;
  position: relative;
  z-index: 1;
}

.hero-hook .hero-lead.web-dev-hero-subtitle {
  max-width: 900px;
  text-wrap: balance;
  margin: 0 auto 16px;
}

/* ── Slide-in card animation (Vue Transition) ── */
.timer-slide-enter-from {
  opacity: 0;
  transform: translateX(100vw);
}

.timer-slide-enter-active {
  transition: opacity 2.2s ease-out, transform 2.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.timer-slide-enter-to {
  opacity: 1;
  transform: translateX(0);
}

/* ── Timer wrapper ── */
.hero-timer-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-lg);
  margin: var(--spacing-xl) auto;
  position: relative;
  z-index: 1;
}

/* ── Color-state CSS variables ── */
.timer-green {
  --timer-c1: var(--color-primary);
  --timer-c2: var(--color-accent-cyan);
  --timer-glow: var(--color-primary-glow);
  --timer-text: var(--color-primary);
}

.timer-yellow {
  --timer-c1: #ffdc40;
  --timer-c2: #ffb300;
  --timer-glow: rgba(255, 220, 64, 0.6);
  --timer-text: #ffe066;
}

.timer-red {
  --timer-c1: #ff3333;
  --timer-c2: #ff0000;
  --timer-glow: rgba(255, 20, 20, 0.75);
  --timer-text: #ff4040;
}

/* ── Ring container ── */
.hero-timer-ring {
  position: relative;
  width: 220px;
  height: 220px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Ambient glow behind the ring */
.hero-timer-glow {
  position: absolute;
  inset: -30px;
  border-radius: 50%;
  background: radial-gradient(circle, var(--timer-glow) 0%, transparent 70%);
  opacity: 0.35;
  filter: blur(30px);
  transition: background 0.4s ease;
  pointer-events: none;
}

/* ── Orbit SVG (outer ring with ticks + satellite) ── */
.hero-timer-orbit {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  animation: orbit-spin 12s linear infinite;
}

.hero-timer-orbit-track {
  fill: none;
  stroke: rgba(255, 255, 255, 0.04);
  stroke-width: 1;
}

.hero-timer-ticks line {
  stroke: rgba(255, 255, 255, 0.12);
  stroke-width: 1;
  stroke-linecap: round;
}

.hero-timer-ticks line.is-major {
  stroke: rgba(255, 255, 255, 0.25);
  stroke-width: 1.5;
}

.hero-timer-satellite circle {
  fill: var(--timer-c1);
  filter: drop-shadow(0 0 6px var(--timer-glow));
  transition: fill 0.4s ease;
}

@keyframes orbit-spin {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
}

/* ── Core SVG (progress arc + dot) ── */
.hero-timer-core {
  position: absolute;
  inset: 20px;
  width: calc(100% - 40px);
  height: calc(100% - 40px);
  transform: rotate(-90deg);
}

.hero-timer-track {
  fill: none;
  stroke: rgba(255, 255, 255, 0.06);
  stroke-width: 5;
}

.hero-timer-progress {
  fill: none;
  stroke-width: 5;
  stroke-linecap: round;
  transition: stroke-dashoffset 0.4s ease;
}

.hero-timer-dot {
  fill: #fff;
  filter: drop-shadow(0 0 8px var(--timer-glow));
  transition: filter 0.4s ease;
}

/* ── Digit ── */
.hero-timer-digit {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  line-height: 1;
  cursor: default;
  transition: color 0.3s ease;
}

.hero-timer-digit-main {
  font-size: 4.5rem;
  font-weight: 900;
  font-variant-numeric: tabular-nums;
  color: var(--timer-text);
  text-shadow: 0 0 40px var(--timer-glow);
  transition: color 0.3s ease, text-shadow 0.3s ease;
}

.hero-timer-digit-sub {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 0.15em;
  margin-top: 4px;
  background: none;
  border: none;
  padding: 0;
  cursor: default;
}

.hero-timer-digit.shake {
  animation: timer-shake 0.5s ease-in-out;
}

@keyframes timer-shake {

  0%,
  100% {
    transform: translateX(0);
  }

  20% {
    transform: translateX(-8px) rotate(-3deg);
  }

  40% {
    transform: translateX(8px) rotate(3deg);
  }

  60% {
    transform: translateX(-6px) rotate(-2deg);
  }

  80% {
    transform: translateX(6px) rotate(2deg);
  }
}

/* ── Shockwave on zero ── */
.hero-timer-shockwave {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 2px solid var(--timer-c1);
  opacity: 0;
  pointer-events: none;
  z-index: 1;
}

.is-boom .hero-timer-shockwave {
  animation: shockwave-expand 0.8s ease-out forwards;
}

.is-boom .hero-timer-shockwave--delay {
  animation-delay: 0.15s;
}

@keyframes shockwave-expand {
  0% {
    transform: scale(1);
    opacity: 0.7;
  }

  100% {
    transform: scale(2.2);
    opacity: 0;
  }
}

/* ── Responsive ── */
@media (max-width: 768px) {
  .hero-timer-ring {
    width: 180px;
    height: 180px;
  }

  .hero-timer-digit-main {
    font-size: 3.5rem;
  }

  .timer-slide-enter-from {
    transform: translateX(100vw);
  }

  .timer-slide-enter-active {
    transition: opacity 1.6s ease-out, transform 1.6s cubic-bezier(0.16, 1, 0.3, 1);
  }

}

@media (max-width: 380px) {
  .hero-timer-ring {
    width: 150px;
    height: 150px;
  }

  .hero-timer-digit-main {
    font-size: 2.75rem;
  }

  .timer-slide-enter-from {
    transform: translateX(100vw);
  }

  .timer-slide-enter-active {
    transition: opacity 1s ease-out, transform 1s cubic-bezier(0.16, 1, 0.3, 1);
  }

}

@keyframes gradient-rotate {
  0% {
    background-position: 0% 50%;
  }

  50% {
    background-position: 100% 50%;
  }

  100% {
    background-position: 0% 50%;
  }
}

@keyframes pulse {

  0%,
  100% {
    opacity: 0.5;
    transform: translateX(-50%) scale(1);
  }

  50% {
    opacity: 0.8;
    transform: translateX(-50%) scale(1.1);
  }
}

@media (max-width: 768px) {
  .hero-content {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .hero-image {
    order: 2;
  }

  .hero-image img {
    max-width: 560px;
  }

  .hero-image-glow {
    filter: blur(30px);
  }

  .hero h1.hero-main-title {
    font-size: 2.25rem;
    line-height: 1.1;
  }

  .hero-buttons {
    justify-content: flex-start;
  }

  .hero-hook {
    /* padding: var(--spacing-xl) var(--spacing-lg) var(--spacing-lg); */
    margin: var(--spacing-lg) auto var(--spacing-xl);
  }

  .hero-hook-title {
    font-size: clamp(1.375rem, 5vw, 2rem);
  }

  .hero-diagnosis-cards {
    grid-template-columns: 1fr;
    gap: var(--spacing-md);
  }

  .hero-diagnosis-card--timer {
    grid-column: 1;
  }

  .hero-diagnosis-card {
    padding: var(--spacing-lg);
  }
}

@media (max-width: 380px) {
  /* .hero-hook {
    padding: var(--spacing-lg) var(--spacing-md) var(--spacing-md);
  } */

  .hero-hook-title {
    font-size: 1.25rem;
  }

  .hero-diagnosis-card {
    padding: var(--spacing-md);
  }
}

.hero-buttons {
  display: flex;
  gap: var(--spacing-md);
  justify-content: flex-start;
  flex-wrap: wrap;
  margin-bottom: var(--spacing-3xl);
}

.scroll-indicator {
  position: absolute;
  bottom: -30px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  color: var(--color-text-muted);
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

.scroll-line {
  width: 1px;
  height: 60px;
  background: linear-gradient(180deg, var(--color-primary), transparent);
  animation: scrollPulse 2s ease-in-out infinite;
}


@keyframes scrollPulse {

  0%,
  100% {
    opacity: 0.3;
    transform: scaleY(0.5);
  }

  50% {
    opacity: 1;
    transform: scaleY(1);
  }
}

/* Features Section */
.features { 
  position: relative;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: var(--spacing-xl);
}

/* Feature Cards */
.feature-card {
  text-align: center;
  padding: var(--spacing-lg) var(--spacing-md);
  background: #15151C;
  border: 1px solid #25252E;
  box-shadow: 0 0 16px rgba(0, 220, 130, 0.08);
  border-radius: 18px;
  position: relative;
  overflow: hidden;
}

/* TransitionGroup enter animation */
.feature-enter-from {
  opacity: 0;
  transform: translateY(40px);
}

.feature-enter-active {
  transition:
    opacity 0.7s ease-out var(--delay, 0ms),
    transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) var(--delay, 0ms);
}

.feature-enter-to {
  opacity: 1;
  transform: translateY(0);
}

.feature-card .gradient-border {
  position: absolute;
  inset: 0;
  border-radius: var(--radius-xl);
  padding: 3px;
  background: linear-gradient(90deg,
      #00DC82,
      #A1A1AA,
      #00DC82);
  background-size: 300% 300%;
  -webkit-mask:
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  mask:
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  z-index: 1;
  opacity: 0;
  transition: opacity var(--transition-normal);
  animation: gradient-rotate 4s linear infinite;
  pointer-events: none;
}

.feature-card:hover .gradient-border {
  opacity: 1;
}

.feature-card:hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-xl), var(--shadow-glow-primary);
  background: var(--color-bg-card-hover);
}

@keyframes gradient-rotate {
  0% {
    background-position: 0% 50%;
  }

  50% {
    background-position: 100% 50%;
  }

  100% {
    background-position: 0% 50%;
  }
}

.feature-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 80px;
  height: 80px;
  margin: 0 auto var(--spacing-lg);
  background: linear-gradient(135deg, rgba(0, 220, 130, 0.1), rgba(139, 92, 246, 0.1));
  border-radius: var(--radius-xl);
  color: var(--color-primary);
  transition: all var(--transition-normal);
}

.feature-card:hover .feature-icon {
  background: linear-gradient(135deg, rgba(0, 220, 130, 0.2), rgba(139, 92, 246, 0.2));
  color: var(--color-primary-light);
  transform: scale(1.05);
}

.feature-icon svg {
  width: 40px;
  height: 40px;
}

.feature-card h3 {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: var(--spacing-sm);
}

.feature-card p {
  color: var(--color-text-secondary);
  font-size: 1.125rem;
  line-height: 1.7;
}

.services-preview {
  padding-top: var(--spacing-4xl);
}

.services-preview .section-header {
  margin-bottom: var(--spacing-xl);
}

/* Services Hooks (hero-style blocks) */
.services-hooks {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2xl);
}

.service-hook {
  width: 100%;
  text-align: center;
}

.service-hook-link {
  display: block;
  text-decoration: none;
  color: inherit;
  transition: transform var(--transition-normal);
}

.service-hook-link:hover {
  transform: translateY(-4px);
}

.service-hook-number {
  font-size: 0.875rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  margin-bottom: var(--spacing-sm);
  display: block;
}

.service-hook-number .gradient-text {
  display: inline-block;
}

.service-hook-title {
  font-size: clamp(1.75rem, 4vw, 3rem);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.01em;
  margin-bottom: var(--spacing-md);
}

.service-hook-title .gradient-text {
  display: inline-block;
  text-shadow: 0 0 40px var(--color-primary-glow);
}

.service-hook-title.service-hook-title--mobile-apps {
  font-size: 1.25rem;
  font-weight: 400;
  line-height: 1.7;
  letter-spacing: normal;
  color: #00dc82;
  margin-bottom: 0;
}

.service-hook-title.service-hook-title--mobile-apps .gradient-text {
  background: none;
  -webkit-text-fill-color: #00dc82;
  color: #00dc82;
  text-shadow: none;
}

.service-hook-description {
  font-size: 1.25rem;
  color: #00dc82;
  line-height: 1.7;
  margin-bottom: 0;
}

.service-hook-extra {
  color: var(--color-text-secondary);
  font-size: 1.5rem;
  line-height: 1.8;
  margin: var(--spacing-sm) 0 0;
}

/* Media queries for services hooks */
@media (max-width: 768px) {
  .services-hooks {
    gap: var(--spacing-3xl);
  }

  .service-hook-title {
    font-size: 1.5rem;
  }

  .service-hook-title.service-hook-title--mobile-apps {
    font-size: 1rem;
  }

  .service-hook-description {
    font-size: 1rem;
  }
}

@media (max-width: 380px) {
  .service-hook-title {
    font-size: 1.25rem;
  }

  .service-hook-title.service-hook-title--mobile-apps {
    font-size: 0.9375rem;
  }

  .service-hook-description {
    font-size: 0.9375rem;
  }
}



.section-footer {
  text-align: left;
  margin-top: var(--spacing-2xl);
}

.btn-project {
  background: linear-gradient(135deg, #00dc82 0%, #00dc82 100%);
  color: #0a0a0f;
  box-shadow: 0 0 10px rgba(0, 220, 130, 0.12);
}

.btn-project::before {
  display: none;
}

.btn-project:hover {
  color: #fff;
  box-shadow: 0 0 17px rgba(0, 220, 130, 0.21);
}

/* Responsive */
@media (max-width: 768px) {
  .hero {
    padding: 100px 0 60px;
  }

  .hero h1 {
    font-size: 2.5rem;
  }

  .hero-description {
    font-size: 1.125rem;
  }

  .scroll-indicator {
    display: none;
  }

  .features-grid,
  .services-grid {
    grid-template-columns: 1fr;
  }

  .section-header h2 {
    font-size: 2rem;    
  }

  .section-header p {
    font-size: 1.125rem;
  }

  .service-hook-extra {
    font-size: 1rem;
  }
}

/* Mobile 320px */
@media (max-width: 380px) {
  .hero {
    padding: 80px 1rem 40px;
  }

  .hero h1 {
    font-size: 1.75rem;
  }

  .hero-description {
    font-size: 1rem;
    margin-bottom: var(--spacing-xl);
  }

  .hero-badge {
    font-size: 1rem;
  }

  .hero-buttons {
    flex-direction: column;
    gap: var(--spacing-sm);
  }

  .hero-buttons a {
    width: 100%;
    justify-content: center;
  }

  /* .features, */
  .services-preview {
    padding: var(--spacing-2xl) 0;
  }

  .section-header {
    margin-bottom: var(--spacing-2xl);    
  }

  .section-header h2 {
    font-size: 1.75rem;
  }

  .section-header p {
    font-size: 1.0625rem;
  }

  .feature-card,
  .service-card {
    padding: var(--spacing-lg);
  }

  .feature-icon,
  .service-icon {
    width: 60px;
    height: 60px;
  }

  .feature-icon svg,
  .service-icon svg {
    width: 30px;
    height: 30px;
  }

  .feature-card h3,
  .service-card h3 {
    font-size: 1.25rem;
  }

  .feature-card p,
  .service-card p {
    font-size: 1rem;
  }

  .service-hook-extra {
    font-size: 0.9375rem;
  }

  .web-dev-block {
    padding: 16px 0 8px;
  }

  .web-dev-text {
    font-size: 0.9375rem;
  }

  .web-dev-cta-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 14px;
    padding: 18px 20px;
  }

  .web-dev-cta-text {
    font-size: 1.125rem;
  }
}

/* ===== Блок «Веб-разработка» — новая типографика ===== */
.web-dev-hero {
  position: relative;
  padding: 40px 0 24px;
  text-align: left;
}

.web-dev-hero--ui-ux-shift {
  padding-top: 30px;
}

.web-dev-hero-title {
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  font-size: clamp(2.5rem, 6vw, 4.5rem);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.01em;
  color: #fff;
  margin: 0 0 24px;
}

.hero h1.web-dev-hero-title {
  font-family: 'Inter', "Inter Fallback: BlinkMacSystemFont", "Inter Fallback: Segoe UI", "Inter Fallback: Helvetica Neue", "Inter Fallback: Arial", "Inter Fallback: Noto Sans", system-ui, -apple-system, sans-serif;
}

.section-header h2.web-dev-hero-title {
  font-size: clamp(2.5rem, 6vw, 4.5rem);
}

.web-dev-hero-title .web-dev-accent {
  color: #00dc82;
}

.hero .hero-title-gradient {
  background: linear-gradient(135deg, #00dc82 0%, #00dc82 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  color: #00dc82;
}

.web-dev-hero-subtitle {
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  font-size: 1.125rem;
  font-weight: 400;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.75);
  margin: 0 0 16px;
}

.hero .hero-lead.web-dev-hero-subtitle {
  color: #B8BEC6;
}

.web-dev-text {
  color: #fff;
  font-size: 1.125rem;
  margin: 0 0 12px;
  line-height: 1.6;
  font-weight: 500;
}

.web-dev-key {
  display: block;
  font-size: 24px;
  line-height: 1.2;
  font-weight: 700;
  color: #fff;
  margin: 20px 0;
}

.web-dev-cta-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  margin-top: 24px;
  padding: 20px 24px;
  background: #15151C;
  border: 1px solid #25252E;
  border-radius: 16px;
}

.web-dev-cta-text {
  color: #fff;
  font-size: 1.25rem;
  font-weight: 700;
}

/* ===== Блок «Для кого? Для всех!» ===== */
.services-for-whom {
  text-align: left;
  margin-top: var(--spacing-3xl);
}

@media (max-width: 768px) {
  .services-for-whom {
    margin-top: var(--spacing-2xl);
  }
}

.btn-quiet {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.9rem 1.8rem;
  border-radius: 5px;
  border: 1px solid #353C40;
  color: #F5F5F7;
  font-weight: 600;
  text-decoration: none;
  cursor: none;
  transition: all var(--transition-normal);
}

.btn-quiet:hover {
  border-color: #00DC82;
  box-shadow: 0 0 24px rgba(0, 220, 130, 0.25);
  transform: translateY(-2px);
}

.service-anchor {
  display: block;
  margin-top: var(--spacing-md);
  color: #00dc82;
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: 0.01em;
}

.cases {
  padding: var(--spacing-4xl) 0;
}

.cases-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--spacing-xl);
}

.case-card {
  position: relative;
  background: var(--color-bg-card);
  border: 1px solid #25252E;
  border-radius: var(--radius-xl);
  padding: var(--spacing-2xl);
  text-align: center;
  overflow: hidden;
}

.case-card--featured {
  border-color: #00DC82;
  box-shadow: 0 0 40px rgba(0, 220, 130, 0.18);
}

.case-metric {
  display: block;
  margin-bottom: var(--spacing-sm);
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 800;
  background: linear-gradient(135deg, #00dc82 0%, #00dc82 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.case-card h3 {
  margin-bottom: var(--spacing-xs);
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--color-text);
}

.case-card p {
  color: var(--color-text-secondary);
  line-height: 1.6;
}

@media (max-width: 900px) {
  .cases-grid {
    grid-template-columns: 1fr;
  }
}
</style>
