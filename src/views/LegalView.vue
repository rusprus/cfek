<script setup>
import { asset } from '../data/site'

const offer1 = asset('media/legal/offer-1.jpg')
const offer2 = asset('media/legal/offer-2.webp')
</script>

<template>
  <main>
    <header class="page-hero wrap">
      <h1>Публичная оферта о заключении договора пожертвования</h1>
      <p class="lede">
        Платёж на сайте, по реквизитам, через SMS или через сервис партнёра означает принятие этой оферты.
        Отдельно действует политика в отношении обработки персональных данных.
      </p>
    </header>
    <section class="section">
      <div class="wrap prose">
        <p>
          <RouterLink class="text-link" to="/privacy">
            Политика в отношении обработки персональных данных
          </RouterLink>
        </p>
        <p class="offer-pages">
          <img
            :src="offer1"
            alt="Публичная оферта о заключении договора пожертвования, страница 1"
          />
          <img
            :src="offer2"
            alt="Публичная оферта о заключении договора пожертвования, страница 2"
          />
        </p>
      </div>
    </section>
  </main>
</template>
