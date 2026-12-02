<script setup>
import { asset, fund } from '../data/site'
import { menu } from '../data/nav'
</script>

<template>
  <footer class="footer">
    <svg class="wave-top" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 60 C 240 0 480 0 720 40 S 1200 100 1440 30 V90 H0Z" fill="#12286b"/></svg>
    <div class="wrap foot">
      <div>
        <img class="logo-w" :src="asset('media/logo-w.png')" alt="Энергия Доброты" />
        <p>{{ fund.legalName }}. Быстро и вовремя помогаем людям в сложной жизненной ситуации.</p>
      </div>
      <div>
        <h4>Разделы</h4>
        <RouterLink v-for="item in menu" :key="item.to" :to="item.to">{{ item.label }}</RouterLink>
      </div>
      <div>
        <h4>Контакты</h4>
        <a :href="fund.phoneHref">{{ fund.phone }}</a>
        <a :href="`mailto:${fund.email}`">{{ fund.email }}</a>
        <a :href="fund.vk" target="_blank" rel="noreferrer">ВКонтакте</a>
        <a :href="fund.telegram" target="_blank" rel="noreferrer">Telegram</a>
        <RouterLink to="/legal">Оферта о пожертвовании</RouterLink>
        <RouterLink to="/privacy">Персональные данные</RouterLink>
        <p class="fine">{{ fund.address }}<br />ИНН {{ fund.inn }} · счёт {{ fund.account }}<br />{{ fund.bank }}, БИК {{ fund.bik }}</p>
      </div>
    </div>
    <div class="wrap fine">© {{ new Date().getFullYear() }} БФ «Энергия Доброты». 12+</div>
  </footer>
</template>
