<script setup>
import { documents } from '../data/site'
</script>

<template>
  <main>
    <header class="page-hero wrap">
      <h1>Документы фонда</h1>
    </header>
    <section class="section">
      <div class="wrap doc-list">
        <component
          :is="item.to ? 'RouterLink' : 'a'"
          v-for="item in documents"
          :key="item.title"
          class="doc"
          :to="item.to || undefined"
          :href="item.to ? undefined : item.href"
          :target="item.to ? undefined : '_blank'"
          :rel="item.to ? undefined : 'noreferrer'"
        >
          <h3>{{ item.title }}</h3>
          <span class="text-link">{{ item.to ? 'Открыть' : 'Скачать PDF' }}</span>
        </component>
        <RouterLink class="doc" to="/reports">
          <h3>Отчёты о расходовании средств</h3>
          <span class="text-link">Открыть раздел</span>
        </RouterLink>
      </div>
    </section>
  </main>
</template>
