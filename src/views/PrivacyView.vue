<script setup>
import { privacyParagraphs } from '../data/privacy'
</script>

<template>
  <main>
    <header class="page-hero wrap">
      <h1>Политика в отношении обработки персональных данных</h1>
      <p class="lede">Текст политики фонда. Он относится к этому сайту.</p>
    </header>
    <section class="section">
      <div class="wrap prose">
        <p v-for="(paragraph, index) in privacyParagraphs" :key="index">{{ paragraph }}</p>
      </div>
    </section>
  </main>
</template>
