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
          <div class="service-hook" v-for="service in allServices" :key="service.id">
            <NuxtLink :to="getServicePath(service)" class="service-hook-link">
              <div v-if="service.slug === 'web-development'" class="web-dev-block web-dev-hero">
                <h3 class="web-dev-hero-title">
                  <span class="web-dev-accent">Веб-разработка</span> —<br/>
                  сайты, которые <span class="web-dev-accent">продают</span>.<br/>
                  Точка.
                </h3>
                <p class="web-dev-hero-subtitle">
                  Проектируем структуру, где нет случайных элементов.<br/>
                  Идеально на телефонах, планшетах, даже на холодильнике с экраном: будет летать.
                  <br>
                  Конверсия в плюс. Скорость загрузки меньше секунды. Заявки идут.
                </p>
              </div>
              <div v-if="service.slug === 'mobile-apps'" class="web-dev-block">
                <div class="web-dev-hero">
                  <h3 class="web-dev-hero-title">
                    <span class="web-dev-accent">Мобильные приложения</span> —<br/>
                    клиенты, которые <span class="web-dev-accent">возвращаются</span>.<br/>
                    Сами.
                  </h3>
                  <p class="web-dev-hero-subtitle">
                    Продажи через мобильный сайт низкие: оформлять заказ неудобно, клиенты уходят.<br>
                    Push вместо СМС, бонусы вместо разовых скидок – приложение само напоминает о вас.<br/>
                    iOS и Android из одной кодовой базы. Заказ в два тапа – от иконки до оплаты.
                  </p>
                </div>
              </div>
              <div v-if="service.slug === 'ui-ux-design'" class="web-dev-block">
                <div class="web-dev-hero web-dev-hero--ui-ux-shift">
                  <h3 class="web-dev-hero-title">
                    <span class="web-dev-accent">UI/UX-дизайн</span> —<br/>
                    интерфейсы, где <span class="web-dev-accent">всё понятно</span>.<br/>
                    С первого экрана.
                  </h3>
                  <p class="web-dev-hero-subtitle">
                    Клиенты заходят и не понимают, куда нажать – и уходят, так и не оформив заказ?<br/>
                    Дизайн делали «для красоты», а конверсия ниже плинтуса – кнопку «Купить» никто не находит?<br/>
                    На телефоне всё съезжает, кнопки крошечные, приходится зумить, как карту метро.                    
                  </p>
                </div>

                
              </div>
              <div v-if="service.slug === 'seo-marketing'" class="web-dev-block">
                <div class="web-dev-hero">
                  <h3 class="web-dev-hero-title">
                    <span class="web-dev-accent">SEO-маркетинг</span> — трафик, который приходит <span class="web-dev-accent">бесплатно</span>.<br/>
                    И остаётся.
                  </h3>
                  <p class="web-dev-hero-subtitle">
                    Вы платите за каждый клик в рекламе, а органика стоит на месте – как будто её и нет?<br/>
                    Конкуренты в ТОПе и получают трафик бесплатно, а ваш сайт прячется на 5-й странице – там его не найдёт даже ваша мама?<br/>
                    Клиенты ищут ваш товар напрямую, но находят соседа по рынку – и уходят к нему?
                  </p>
                </div>

                
              </div>
              <div v-if="service.slug === 'technical-support'" class="web-dev-block">
                <div class="web-dev-hero">
                  <h3 class="web-dev-hero-title">
                    <span class="web-dev-accent">Техподдержка</span> —<br/>
                    это когда сайт работает всегда, <span class="web-dev-accent">когда нужно</span>.<br/>
                    Без паники.
                  </h3>
                  <p class="web-dev-hero-subtitle">
                    Сайт падает именно в час пик – когда вы запустили рекламу и клиенты готовы покупать?<br/>
                    Вы узнаёте о проблеме от клиентов, а не от своей команды? «Ваш сайт не работает» – сообщение, которое бьёт по репутации.<br/>
                    Разработчик отвечает через сутки – или вообще пропал, и вы не знаете, кому звонить?
                  </p>
                </div>

                
              </div>
              <div v-if="service.slug === 'consulting'" class="web-dev-block">
                <div class="web-dev-hero">
                  <h3 class="web-dev-hero-title">
                    Консалтинг —<br/>
                    решения на <span class="web-dev-accent">цифрах</span>, а не на догадках.<br/>
                    Спокойно.
                  </h3>
                  <p class="web-dev-hero-subtitle">
                    Вы тратите на разработку в несколько раз больше, чем планировали – а результат не оправдывает вложений?<br/>
                    Нанимаете подрядчиков, но каждый тянет в свою сторону, и вы не понимаете, кто за что отвечает?<br/>
                    Сайт переделывали уже дважды, но до сих пор не уверены, что работает как надо?
                  </p>
                </div>


              </div>
              <p class="service-hook-description">{{ service.description }}</p>
              <div class="service-hook-footer">
                <span v-if="service.anchor" class="service-anchor">{{ service.anchor }}</span>
                <span class="service-detail">Подробнее <span aria-hidden="true">→</span></span>
              </div>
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
import { services as allServices, getServicePath } from '~/data/services'

const heroImage = useRuntimeConfig().app.baseURL + 'appweb-hero-transparent.webp'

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
.feature-card p { color: #b8bec6; font-size: 0.9375rem; line-height: 1.6; }
.services-hooks { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; }
.service-hook { min-width: 0; }
.service-hook-link {
  display: flex;
  flex-direction: column;
  height: 100%;
  gap: 1rem;
  padding: clamp(1.25rem, 2.5vw, 2rem);
  border: 1px solid #292931;
  background: #15151c;
  border-radius: 14px;
  color: var(--color-text);
  transition: border-color 0.2s, background 0.2s;
}
.service-hook-link:hover, .service-hook-link:focus-visible { border-color: rgba(0,220,130,0.55); color: var(--color-text); background: #191a20; }
.web-dev-block, .web-dev-hero { min-width: 0; }
.service-hook .web-dev-hero-title { font-size: clamp(1.375rem, 2.4vw, 1.75rem); line-height: 1.3; letter-spacing: -0.02em; font-weight: 700; margin: 0 0 0.875rem; }
.service-hook .web-dev-hero-title br { display: none; }
.web-dev-hero-subtitle { color: #babcc5; font-size: 0.9375rem; line-height: 1.65; }
.service-hook .web-dev-hero-subtitle br { display: block; content: ''; margin-top: 0.35rem; }
.service-hook-description { color: #d4d6dd; font-size: 0.9375rem; line-height: 1.6; margin-top: auto; }
.service-hook-footer { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.625rem; border-top: 1px solid #303038; padding-top: 0.875rem; }
.service-anchor { color: #00dc82; font-weight: 600; font-size: 0.875rem; }
.service-detail { font-size: 0.875rem; color: #f5f5f7; font-weight: 600; white-space: nowrap; margin-left: auto; }
.service-hook-link:hover .service-detail { color: #00dc82; }
.services-for-whom { margin-top: 2rem; }
.services-for-whom h3 { font-size: clamp(1.375rem, 2.5vw, 1.75rem); line-height: 1.25; margin-bottom: 0.5rem; }
.section-footer { margin-top: 1.5rem; }
.cases { padding-bottom: var(--section-space); }
.cases-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; }
.case-card { background: #15151c; border: 1px solid #292931; border-radius: 14px; padding: clamp(1.25rem, 2.5vw, 2rem); text-align: left; min-width: 0; }
.case-card--featured { border-color: rgba(0,220,130,0.5); }
.case-metric { display: block; color: #00dc82; font-size: clamp(1.5rem, 3vw, 2.25rem); font-weight: 800; line-height: 1.15; margin-bottom: 0.75rem; overflow-wrap: anywhere; }
.case-card h3 { font-size: 1.125rem; line-height: 1.35; margin-bottom: 0.5rem; }
.case-card p { font-size: 0.9375rem; color: #b8bec6; line-height: 1.6; }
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
  .btn-project, .btn-quiet, .feature-card, .service-hook-link { transition: none; }
  .btn-project:hover { transform: none; }
}
</style>
