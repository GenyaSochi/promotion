export interface Service {
  id: number
  slug: string
  iconName: string
  title: string
  description: string
  showTitle: boolean
  anchor?: string
  features: string[]
}

export const services: Service[] = [
  {
    id: 1,
    slug: 'web-development',
    iconName: 'code',
    title: 'Веб-разработка',
    description: 'Сайт на Nuxt, CMS для правок без разработчика, заявки в Telegram',
    showTitle: false,
    anchor: 'от 150 000 ₽ · 3 недели',
    features: [
      'Сделаем так, чтобы сайт открывался за секунду и красиво выглядел на телефоне',
      'Сайт-визитка компании',
      'Интернет-магазины',
      'Адаптивный дизайн'
    ]
  },
  {
    id: 2,
    slug: 'mobile-apps',
    iconName: 'smartphone',
    title: 'Мобильные приложения',
    description: 'iOS и Android из одной кодовой базы. Push вместо СМС, оплата в два тапа',
    showTitle: true,
    anchor: 'заявки в среднем +34%',
    features: [
      'iOS и Android приложения',
      'Кроссплатформенная разработка',
      'Интеграция с API',
      'Публикация в сторах'
    ]
  },
  {
    id: 3,
    slug: 'ui-ux-design',
    iconName: 'palette',
    title: 'UI/UX Дизайн',
    description: 'Прототип, дизайн-система и адаптив, которые ведут пользователя к заявке',
    showTitle: false,
    anchor: 'прототип на 5-й день',
    features: [
      'Исследование пользователей',
      'Прототипирование',
      'Визуальный дизайн',
      'Дизайн-системы'
    ]
  },
  {
    id: 4,
    slug: 'seo-marketing',
    iconName: 'trending-up',
    title: 'SEO и Маркетинг',
    description: 'Органический трафик из Яндекса и Google без оплаты за каждый клик',
    showTitle: false,
    anchor: 'трафик без оплаты за клики',
    features: [
      'Техническая оптимизация',
      'Контент-стратегия',
      'Контекстная реклама',
      'Аналитика и отчётность'
    ]
  },
  {
    id: 5,
    slug: 'technical-support',
    iconName: 'wrench',
    title: 'Техническая поддержка',
    description: 'Мониторинг, бэкапы и правки без поиска пропавшего разработчика',
    showTitle: false,
    anchor: 'ответ до 2 часов в рабочее время',
    features: [
      'Мониторинг',
      'Обновления и патчи',
      'Резервное копирование',
      'Консультации'
    ]
  },
  {
    id: 6,
    slug: 'consulting',
    iconName: 'lightbulb',
    title: 'Консалтинг',
    description: 'Аудит процессов и план разработки в цифрах до старта работ',
    showTitle: false,
    anchor: 'план до старта работ',
    features: [
      'Аудит текущих систем',
      'Технологический консалтинг',
      'Оптимизация процессов',
      'Обучение команды'
    ]
  }
]

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find(s => s.slug === slug)
}

export function getServicePath(service: Pick<Service, 'slug'>): string {
  return service.slug === 'web-development' ? '/web' : `/services/${service.slug}`
}
