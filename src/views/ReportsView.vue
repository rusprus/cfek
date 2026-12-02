<script setup>
import { onMounted } from 'vue'
import { reports } from '../data/site'
import { loadMixplatStat, mixplatStatId } from '../mixplat'

onMounted(loadMixplatStat)
</script>

<template>
  <main>
    <header class="page-hero wrap">
      <h1>Отчёты и благодарность</h1>
      <p class="lede">
        Ниже — куда уходят пожертвования. Рядом фонд благодарит плательщиков: лента обновляется сразу после платежа.
      </p>
    </header>
    <section class="section">
      <div class="wrap paper">
        <h2>Мы благодарим</h2>
        <p>Имена и суммы тех, кто только что помог.</p>
        <div :id="mixplatStatId" class="mixplat-slot thanks" data-type="mixplat-stat" data-d7wl-dispatched="true"></div>
      </div>
      <div class="wrap doc-list" style="margin-top: 18px">
        <a v-for="item in reports" :key="item.href" class="doc" :href="item.href" target="_blank" rel="noreferrer">
          <span class="muted">{{ item.year }}</span>
          <h3>{{ item.title }}</h3>
        </a>
      </div>
    </section>
  </main>
</template>
