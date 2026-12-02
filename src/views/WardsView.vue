<script setup>
import { computed, ref } from 'vue'
import { wards } from '../data/site'

const filter = ref('all')
const filters = [
  { id: 'all', label: 'Все' },
  { id: 'child', label: 'Дети' },
  { id: 'adult', label: 'Взрослые' },
  { id: 'urgent', label: 'Срочный сбор' },
  { id: 'long', label: 'Долгосрочная помощь' },
]

const visible = computed(() => {
  if (filter.value === 'all' || filter.value === 'child' || filter.value === 'long') return wards
  return []
})
</script>

<template>
  <main>
    <header class="page-hero wrap">
      <h1>Подопечные</h1>
      <p class="lede">
        Дети, которых фонд уже сопровождает. На карточке — имя и фотография.
        Отдельный диагноз и сумму сбора фонд не публикует: пожертвование идёт на проект целиком.
      </p>
    </header>
    <section class="section">
      <div class="wrap">
        <div class="toggle">
          <button v-for="item in filters" :key="item.id" type="button" :class="{ on: filter === item.id }" @click="filter = item.id">
            {{ item.label }}
          </button>
        </div>
        <p v-if="!visible.length" class="lede">
          Таких карточек нет. Помощь можно направить на проект целиком.
        </p>
        <div v-else class="card-grid" style="margin-top: 18px">
          <article v-for="item in visible" :key="item.slug" class="card">
            <img :src="item.image" :alt="item.name" />
            <div class="card-body">
              <h3>{{ item.name }}</h3>
              <p>Подопечный фонда. Пожертвование идёт на проект, а не в отдельный сбор с указанной суммой.</p>
              <RouterLink class="text-link" :to="`/wards/${item.slug}`">{{ item.paragraphs ? 'История' : 'Карточка' }}</RouterLink>
              <RouterLink class="btn" to="/donate" style="margin-top: 14px">Помочь</RouterLink>
            </div>
          </article>
        </div>
      </div>
    </section>
  </main>
</template>
