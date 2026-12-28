<template>
  <div id="contact" class="contact-page">
    <section class="hero">
      <div class="container">
        <h2 class="contact-hero-title">Заказать <span class="contact-accent">проект</span></h2>
        <p class="contact-hero-subtitle">Свяжитесь с нами — мы всегда рады помочь</p>
      </div>
    </section>

    <section class="contact-content">
      <div class="container">
        <div class="contact-grid">
          <div class="contact-info">
            <h3>Как с нами связаться</h3>
            <p class="info-text">
              Заполните форму, и мы свяжемся с вами в ближайшее время
            </p>

            <div class="timeline">
              <div class="timeline-item" v-for="item in contactItems" :key="item.id">
                <div class="timeline-dot"></div>
                <div class="timeline-content">
                  <h3>{{ item.title }}</h3>
                  <a v-if="item.href" :href="item.href" class="contact-link">{{ item.value }}</a>
                  <p v-else>{{ item.value }}</p>
                </div>
              </div>
            </div>

            <div class="social-section">
              <h3>Мы в соцсетях</h3>
              <div class="social-links">
                <a href="https://t.me/GenyaSochi" class="social-link" aria-label="Telegram" target="_blank" rel="noopener noreferrer">
                  <span>Telegram</span>
                </a>
                <a href="https://max.ru/u/f9LHodD0cOI-TPMMpsfZv29lGZ9rHyGWIOQKmB4uCt1OOJsBt-3rhVcvLjA" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="Max">
                  <span>Max</span>
                </a>
              </div>
            </div>
          </div>

          <div class="contact-form-wrapper">
            <form class="contact-form" @submit.prevent="submitForm">
              <h3>Напишите нам</h3>

              <div class="form-columns">
                <div class="form-col form-col-contacts">
                  <div class="form-group">
                    <label for="name">Ваше имя</label>
                    <input
                      id="name"
                      v-model="form.name"
                      name="name"
                      type="text"
                      placeholder="Иван Иванов"
                      required
                    />
                  </div>
                  <div class="form-group">
                    <label for="email">Email</label>
                    <input
                      id="email"
                      v-model="form.email"
                      name="email"
                      type="email"
                      placeholder="example@mail.ru"
                      required
                    />
                  </div>
                  <div class="form-group">
                    <label for="phone">Телефон</label>
                    <input
                      id="phone"
                      v-model="form.phone"
                      name="phone"
                      type="tel"
                      placeholder="+7 (999) 000-00-00"
                    />
                  </div>
                </div>
                <div class="form-col form-col-service">
                  <label>Интересующая услуга</label>
                  <div class="service-chips">
                    <label
                      v-for="service in services"
                      :key="service"
                      class="service-chip"
                      :class="{ active: form.service === service }"
                    >
                      <input
                        type="radio"
                        :value="service"
                        v-model="form.service"
                        name="service"
                        class="service-chip-input"
                      />
                      {{ service }}
                    </label>
                  </div>
                </div>
              </div>

              <div class="form-group">
                <label for="message">Сообщение</label>
                <textarea
                  id="message"
                  v-model="form.message"
                  name="message"
                  rows="5"
                  placeholder="Расскажите о вашем проекте..."
                  required
                ></textarea>
              </div>

              <div class="form-group checkbox-group">
                <label class="checkbox-label">
                  <input
                    type="checkbox"
                    v-model="form.agreement"
                    required
                  />
                  <span class="checkbox-text">
                    Я даю согласие на обработку персональных данных
                  </span>
                </label>
              </div>

              <button type="submit" class="btn-submit" :disabled="isSubmitting">
                {{ isSubmitting ? 'Отправка...' : 'Отправить сообщение' }}
              </button>

              <p v-if="submitMessage" :class="['submit-message', submitStatus]">
                {{ submitMessage }}
              </p>

              <p class="privacy-note">
                Отправляя форму, вы принимаете
                <NuxtLink to="/privacy">политику конфиденциальности</NuxtLink>
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
interface ContactItem {
  id: number
  iconName: string
  title: string
  value: string
  href?: string
}

const contactItems: ContactItem[] = [
  { id: 1, iconName: 'email', title: 'Email', value: 'promotion.w@yandex.ru', href: 'mailto:promotion.w@yandex.ru' },
  { id: 4, iconName: 'clock', title: 'Режим работы', value: 'Пн-Пт: 9:00 - 18:00' }
]

const services = [
  'Веб-разработка',
  'Мобильные приложения',
  'UI/UX Дизайн',
  'SEO и Маркетинг',
  'Техническая поддержка',
  'Консалтинг'
]

const form = ref({
  name: '',
  email: '',
  phone: '',
  service: '',
  message: '',
  agreement: false
})

const isSubmitting = ref(false)
const submitMessage = ref('')
const submitStatus = ref<'success' | 'error'>('success')

const submitForm = async () => {
  isSubmitting.value = true
  submitMessage.value = ''

  try {
    await $fetch('/api/contact', {
      method: 'POST',
      body: form.value
    })

    submitMessage.value = 'Спасибо! Ваше сообщение отправлено. Мы свяжемся с вами в ближайшее время.'
    submitStatus.value = 'success'

    form.value = {
      name: '',
      email: '',
      phone: '',
      service: '',
      message: '',
      agreement: false
    }
  } catch (error) {
    submitMessage.value = 'Ошибка при отправке. Попробуйте позже или напишите нам напрямую на почту.'
    submitStatus.value = 'error'
    console.error('Ошибка отправки формы:', error)
  } finally {
    isSubmitting.value = false
  }

  setTimeout(() => {
    submitMessage.value = ''
  }, 5000)
}
</script>

<style scoped>
.contact-page {
  min-width: 0;
}

.hero {
  padding: 0 0 clamp(1.5rem, 3vw, 2.5rem);
  text-align: left;
}

.contact-hero-title {
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  font-size: clamp(1.875rem, 3.6vw, 3rem);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.03em;
  color: #fff;
  margin: 0 0 0.625rem;
}

.contact-accent {
  color: #00dc82;
}

.contact-hero-subtitle {
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  font-size: 1.125rem;
  font-weight: 400;
  line-height: 1.6;
  color: #fff;
  max-width: 760px;
  margin: 0;
}

.contact-content {
  padding: 0 0 clamp(3.5rem, 6vw, 5.5rem);
}

.contact-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.5fr);
  gap: clamp(1.5rem, 4vw, 3.5rem);
}

.contact-info > h3,
.contact-form-wrapper h3 {
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  font-size: clamp(1.25rem, 2.3vw, 1.5rem);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.03em;
  color: #fff;
  margin: 0 0 12px;
}

.info-text {
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  font-size: 1rem;
  line-height: 1.6;
  color: #b8bec6;
  margin-bottom: 36px;
}

/* Timeline */
.timeline {
  position: relative;
  padding-left: 32px;
}

.timeline::before {
  content: '';
  position: absolute;
  left: 7px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: linear-gradient(180deg, #00dc82, #00dc82, rgba(0, 220, 130, 0.1));
  border-radius: 2px;
}

.timeline-item {
  position: relative;
  margin-bottom: 32px;
  cursor: none;
}

.timeline-dot {
  position: absolute;
  left: -32px;
  top: 4px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #0a0a0f;
  border: 3px solid #00dc82;
  transition: background 0.2s, border-color 0.2s, box-shadow 0.2s;
}

.timeline-item:hover .timeline-dot {
  background: #00dc82;
  border-color: #00dc82;
  box-shadow: 0 0 15px rgba(0, 220, 130, 0.5);
}

.timeline-content h3 {
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #00dc82;
  margin: 0 0 4px;
}

.timeline-content p,
.contact-link {
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  font-size: 1.125rem;
  color: #fff;
  text-decoration: none;
  line-height: 1.5;
  margin: 0;
}

.contact-link:hover {
  color: #00dc82;
}

/* Social */
.social-section {
  margin-top: 40px;
  padding-left: 32px;
}

.social-section h3 {
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #a1a1aa;
  margin: 0 0 14px;
}

.social-links {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.social-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: transparent;
  color: #fff;
  font-weight: 600;
  font-size: 0.95rem;
  text-decoration: none;
  transition: all 0.25s;
  cursor: none;
}

.social-link::before {
  content: '→';
  color: #00dc82;
  transition: color 0.2s;
}

.social-link:hover {
  border-color: #00dc82;
  background: rgba(0, 220, 130, 0.08);
  transform: translateX(4px);
}

/* Form */
.contact-form {
  display: flex;
  flex-direction: column;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.form-columns {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 1.5rem;
  margin-bottom: 24px;
  align-items: start;
}

.form-col-contacts {
  display: flex;
  flex-direction: column;
}

.form-col-service > label {
  display: block;
  margin-bottom: 12px;
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  font-size: 0.9rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.7);
}

.form-group {
  margin-bottom: 24px;
  position: relative;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  font-size: 0.9rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.7);
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 12px 0;
  background: transparent;
  border: none;
  border-bottom: 2px solid rgba(255, 255, 255, 0.12);
  border-radius: 0;
  font-size: 1.125rem;
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  color: #fff;
  transition: border-color 0.3s;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-bottom-color: #00dc82;
}

.form-group textarea {
  resize: vertical;
  min-height: 100px;
}

.form-group input::placeholder,
.form-group textarea::placeholder {
  color: #a1a1aa;
}

/* Service chips */
.service-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.service-chip {
  display: inline-flex;
  align-items: center;
  padding: 10px 20px;
  border-radius: 50px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: transparent;
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.9rem;
  font-weight: 500;
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  transition: all 0.2s;
  cursor: none;
}

.service-chip:hover {
  border-color: rgba(0, 220, 130, 0.4);
  color: #fff;
}

.service-chip.active {
  border-color: #00dc82;
  background: rgba(0, 220, 130, 0.1);
  color: #00dc82;
  font-weight: 600;
}

.service-chip-input {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
  pointer-events: none;
}

.checkbox-group {
  margin: 8px 0 28px;
}

.checkbox-label {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  cursor: none;
  color: #b8bec6;
  font-size: 0.85rem;
  line-height: 1.5;
}

.checkbox-label input[type="checkbox"] {
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  margin-top: 2px;
  cursor: none;
  accent-color: #00dc82;
}

.checkbox-text {
  user-select: none;
}

.btn-submit {
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 0.875rem 1.35rem;
  background: #00dc82;
  border: 2px solid #00dc82;
  border-radius: 6px;
  font-size: 1rem;
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  font-weight: 700;
  color: #0a0a0f;
  cursor: none;
  transition: color 0.3s, border-color 0.3s, box-shadow 0.3s, background 0.3s;
  position: relative;
}

.btn-submit:hover:not(:disabled) {
  color: #07110d;
  border-color: transparent;
  background: #00dc82;
  box-shadow: 0 0 40px rgba(0, 220, 130, 0.3);
}

.btn-submit:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.submit-message {
  margin-top: 16px;
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  font-size: 1.125rem;
  font-weight: 500;
}

.submit-message.success {
  color: #00dc82;
}

.submit-message.error {
  color: #ef4444;
}

.privacy-note {
  margin-top: 16px;
  color: #a1a1aa;
  font-size: 0.8rem;
  line-height: 1.5;
}

.privacy-note a {
  color: #00dc82;
  text-decoration: none;
  cursor: none;
}

.privacy-note a:hover {
  text-decoration: underline;
}

@media (max-width: 768px) {
  .contact-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .form-row {
    grid-template-columns: 1fr;
  }

  .form-columns {
    grid-template-columns: 1fr;
    gap: 32px;
  }
}

.contact-info, .contact-form-wrapper, .form-col { min-width: 0; }
.contact-link { overflow-wrap: anywhere; }
.contact-form-wrapper {
  background: #15151c;
  border: 1px solid #292931;
  padding: clamp(1rem, 3vw, 2rem);
  border-radius: 14px;
}
.service-chip:focus-within { outline: 2px solid #00dc82; outline-offset: 2px; }
.service-chip { max-width: 100%; overflow-wrap: anywhere; }
.form-group .checkbox-label { display: flex; }
@media (max-width: 960px) {
  .contact-grid { grid-template-columns: minmax(0, 1fr); gap: 2rem; }
}
@media (max-width: 480px) {
  .btn-submit { width: 100%; justify-content: center; }
  .form-columns { gap: 1rem; }
}
</style>
