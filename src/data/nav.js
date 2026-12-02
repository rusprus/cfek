export const menu = [
  {
    label: 'Помочь фонду',
    to: '/donate',
    button: true,
    children: [
      { to: '/help', label: 'Как помочь' },
      { to: '/volunteers', label: 'Донорам и волонтёрам' },
      { to: '/organizations', label: 'Партнёрам' },
    ],
  },
  { label: 'Нужна помощь', to: '/need-help' },
  {
    label: 'Наша работа',
    to: '/programs',
    children: [
      { to: '/programs', label: 'Проекты' },
      { to: '/wards', label: 'Подопечные' },
    ],
  },
  {
    label: 'Новости и события',
    to: '/news',
    children: [
      { to: '/news', label: 'Новости' },
      { to: '/events', label: 'События' },
      { to: '/press', label: 'СМИ' },
    ],
  },
  {
    label: 'О фонде',
    to: '/about',
    children: [
      { to: '/about', label: 'О фонде' },
      { to: '/team', label: 'Команда' },
      { to: '/documents', label: 'Документы' },
    ],
  },
  { label: 'Отчёты', to: '/reports' },
  { label: 'Контакты', to: '/contacts' },
]

export function menuActive(path, item) {
  const targets = [item.to, ...(item.children || []).map((child) => child.to)]
  return targets.some((target) => path === target || path.startsWith(`${target}/`))
}
