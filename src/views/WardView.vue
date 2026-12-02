<script setup>
import { computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { wards } from '../data/site'

const route = useRoute()
const router = useRouter()
const ward = computed(() => wards.find((item) => item.slug === route.params.slug))

watch(ward, (value) => {
  if (!value) router.replace('/wards')
})
</script>

<template>
  <main v-if="ward">
    <header class="page-hero wrap">
      <p class="muted">Подопечный · {{ ward.date }}</p>
      <h1>{{ ward.name }}</h1>
      <p v-if="ward.lead" class="lede">{{ ward.lead }}</p>
      <p v-else class="lede">На карточке фонда опубликованы имя и фотография. Отдельного текста истории нет.</p>
    </header>
    <section class="section">
      <div class="wrap split">
        <div class="figure">
          <img :src="ward.image" :alt="ward.name" />
        </div>
        <div class="prose">
          <p v-for="(paragraph, index) in ward.paragraphs || []" :key="index">{{ paragraph }}</p>
          <p v-if="!ward.paragraphs">Пожертвование идёт на проекты фонда, а не в отдельный сбор на этого подопечного.</p>
          <RouterLink class="btn" to="/donate" style="margin-top: 18px">Помочь</RouterLink>
        </div>
      </div>
    </section>
  </main>
</template>
