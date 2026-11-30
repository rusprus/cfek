<script setup>
import { onMounted } from 'vue'
import { fund, helpWays } from '../data/site'
import { loadMixplatSubscribers, mixplatSubscribersId } from '../mixplat'

onMounted(loadMixplatSubscribers)
</script>

<template>
  <main>
    <header class="page-hero wrap">
      <h1>Есть очень много разных способов помочь.</h1>
      <p class="lede">Пожертвование — только один из них. Выберите удобный формат.</p>
    </header>
    <section class="section">
      <div class="wrap way-grid">
        <article v-for="way in helpWays" :key="way.title" class="way">
          <h3>{{ way.title }}</h3>
          <p>{{ way.text }}</p>
          <RouterLink class="text-link" :to="way.to">Подробнее</RouterLink>
        </article>
        <article class="way">
          <h3>SMS и онлайн-форма</h3>
          <p>Карта, СБП и SMS принимает Mixplat. Деньги приходят на счёт фонда.</p>
          <RouterLink class="text-link" to="/donate">Открыть форму пожертвования</RouterLink>
        </article>
        <article class="way">
          <h3>Ozon</h3>
          <p>Пожертвование через сервис Ozon — для покупателей и компаний на площадке. Напишите, подключим.</p>
          <a class="text-link" :href="`mailto:${fund.email}?subject=${encodeURIComponent('Пожертвование через Ozon')}`">{{ fund.email }}</a>
        </article>
        <article class="way">
          <h3>Передать вещи</h3>
          <p>Игрушки, одежда и канцелярия для подопечных. Созвонитесь перед передачей.</p>
          <p>
            <a :href="fund.pressPhoneHref">{{ fund.pressPhone }}</a><br />
            <a :href="`mailto:${fund.email}`">{{ fund.email }}</a>
          </p>
        </article>
      </div>
      <div class="wrap paper" style="margin-top: 22px">
        <h2>Договоры оферты</h2>
        <p class="lede">
          Перед платежом действуют оферта фонда и политика обработки персональных данных.
          Для SMS — договоры операторов, в том числе МТС.
        </p>
        <p style="margin-top: 14px">
          <RouterLink class="text-link" to="/legal">Публичная оферта о заключении договора пожертвования</RouterLink>
        </p>
        <p>
          <a class="text-link" href="https://cfek.ru/privacy-policy/" target="_blank" rel="noreferrer">
            Политика в отношении обработки персональных данных
          </a>
        </p>
        <div
          :id="mixplatSubscribersId"
          class="mixplat-slot"
          data-type="mixplat-info-block"
          data-d7wl-dispatched="true"
        ></div>
      </div>
    </section>
  </main>
</template>
