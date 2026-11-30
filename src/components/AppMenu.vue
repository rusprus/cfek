<script setup>
import { ref, watch } from 'vue'
import { ui, closeMenu } from '../menu'

const extra = ref(false)
const primary = [
  { to: '/about', label: 'О фонде' },
  { to: '/programs', label: 'Проекты' },
  { to: '/wards', label: 'Подопечные' },
  { to: '/events', label: 'События' },
  { to: '/contacts', label: 'Контакты' },
]
const more = [
  { to: '/organizations', label: 'Партнёрам' },
  { to: '/help', label: 'Как помочь' },
  { to: '/volunteers', label: 'Донорам и волонтёрам' },
  { to: '/need-help', label: 'Нужна помощь' },
  { to: '/news', label: 'Новости' },
  { to: '/reports', label: 'Отчёты' },
  { to: '/documents', label: 'Документы' },
]

watch(
  () => ui.menuOpen,
  (open) => {
    if (!open) extra.value = false
  },
)
</script>

<template>
  <div v-if="ui.menuOpen" class="menu-layer">
    <header>
      <strong>Энергия Доброты</strong>
      <button type="button" @click="closeMenu">Закрыть</button>
    </header>
    <nav class="menu-grid" aria-label="Разделы">
      <RouterLink v-for="item in primary" :key="item.to" :to="item.to" @click="closeMenu">
        {{ item.label }}
      </RouterLink>
      <RouterLink class="btn menu-donate" to="/donate" @click="closeMenu">Пожертвовать</RouterLink>
      <button class="menu-more" type="button" @click="extra = !extra">
        {{ extra ? 'Скрыть остальные разделы' : 'Ещё разделы' }}
      </button>
      <div v-if="extra" class="menu-extra">
        <RouterLink v-for="item in more" :key="item.to" :to="item.to" @click="closeMenu">
          {{ item.label }}
        </RouterLink>
      </div>
    </nav>
  </div>
</template>
