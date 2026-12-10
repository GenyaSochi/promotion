<template>
  <section class="proto-section">
    <div class="proto-wrap">
      <div class="proto-canvas">
        <div class="proto-frame">
          <h1 class="proto-title">
            <span class="proto-accent">Веб-разработка —</span><br />
            сайты, которые <span class="proto-accent">продают.</span><br />
            Точка.
          </h1>
          <p class="proto-subtitle">
            Проектируем структуру, где нет случайных элементов.<br />
            Идеально на телефонах, планшетах, даже на холодильнике с экраном: будет летать.<br />
            Конверсия в плюс. Скорость загрузки меньше секунды. Заявки идут.
          </p>
        </div>
      </div>
      <NuxtLink to="/" class="proto-back">← На главную</NuxtLink>
    </div>
  </section>
</template>

<script setup lang="ts">
definePageMeta({
  title: 'Прототип: Веб-разработка - AppWeb'
})

useHead({
  title: 'Прототип: Веб-разработка - AppWeb',
  meta: [
    { name: 'description', content: 'Прототип hero-блока «Веб-разработка» по SVG-макету' },
    { name: 'robots', content: 'noindex, nofollow' }
  ]
})
</script>

<style scoped>
.proto-section {
  padding: var(--spacing-4xl) 20px;
}

.proto-wrap {
  max-width: 1000px;
  margin: 0 auto;
}

.proto-canvas {
  padding: clamp(0.5rem, 2vw, 1.25rem);
  background: #0b111e;
}

.proto-frame {
  border: 2px solid #00b3d3;
  padding: clamp(1.25rem, 4vw, 2.5rem);
}

.proto-title {
  margin: 0;
  font-size: clamp(1.75rem, 6.4vw, 4rem);
  font-weight: 700;
  line-height: 1.25;
  color: #fff;
}

.proto-accent {
  color: #00b3d3;
}

.proto-subtitle {
  margin: 1.5rem 0 0;
  font-size: clamp(1rem, 2.4vw, 1.5rem);
  font-weight: 400;
  line-height: 1.65;
  color: #fff;
}

.proto-back {
  display: inline-block;
  margin-top: var(--spacing-xl);
  font-size: 1.125rem;
  font-weight: 500;
  color: #00b3d3;
  cursor: none;
  transition: color 0.3s ease;
}

.proto-back:hover {
  color: var(--color-primary);
}

@media (max-width: 768px) {
  .proto-section {
    padding: var(--spacing-2xl) 16px;
  }
}
</style>
