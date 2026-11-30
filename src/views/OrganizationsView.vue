<script setup>
import { ref } from 'vue'
import { fund, orgWays, partners } from '../data/site'

const sent = ref(false)
const form = ref({ org: '', name: '', contact: '', format: 'Сбор среди сотрудников', message: '', consent: false })
const formats = ['Сбор среди сотрудников', 'Корпоративное волонтёрство', 'Прямая поддержка проекта', 'Другое']

function submit() {
  const subject = encodeURIComponent(`Партнёрство: ${form.value.org}`)
  const body = encodeURIComponent(
    `${form.value.org}\n${form.value.name}\n${form.value.contact}\nФормат: ${form.value.format}\n\n${form.value.message}`,
  )
  window.location.href = `mailto:${fund.email}?subject=${subject}&body=${body}`
  sent.value = true
}
</script>

<template>
  <main>
    <header class="page-hero wrap">
      <h1>Партнёрам</h1>
      <p class="lede">
        Фонд работает с компаниями, которые развивают корпоративную социальную ответственность.
        Участие показывает приоритеты компании, усиливает HR-бренд и даёт команде понятный способ помогать.
      </p>
    </header>

    <section class="section">
      <div class="wrap org-grid">
        <article v-for="way in orgWays" :key="way.title" class="way">
          <h3>{{ way.title }}</h3>
          <p>{{ way.text }}</p>
          <ul>
            <li v-for="point in way.points" :key="point">{{ point }}</li>
          </ul>
        </article>
      </div>
      <div class="wrap" style="margin-top: 28px">
        <h2>Кто уже рядом</h2>
        <div class="partner-grid">
          <img v-for="item in partners" :key="item.name" :src="item.image" :alt="item.name" />
        </div>
      </div>
      <form class="wrap paper" style="margin-top: 22px" @submit.prevent="submit">
        <h2>Стать партнёром</h2>
        <p class="lede">Расскажите, как хотите помочь. Фонд ответит на {{ fund.email }}.</p>
        <div class="split" style="margin-top: 16px">
          <label class="field">
            <span>Организация</span>
            <input v-model="form.org" required />
          </label>
          <label class="field">
            <span>Имя</span>
            <input v-model="form.name" required />
          </label>
        </div>
        <label class="field">
          <span>Телефон или почта</span>
          <input v-model="form.contact" required />
        </label>
        <label class="field">
          <span>Формат</span>
          <select v-model="form.format">
            <option v-for="item in formats" :key="item">{{ item }}</option>
          </select>
        </label>
        <label class="field">
          <span>Идея</span>
          <textarea v-model="form.message" required></textarea>
        </label>
        <label class="check">
          <input v-model="form.consent" type="checkbox" required />
          <span>
            Соглашаюсь на обработку данных по
            <a href="https://cfek.ru/privacy-policy/" target="_blank" rel="noreferrer">политике фонда</a>.
          </span>
        </label>
        <button class="btn" type="submit">Отправить заявку</button>
        <p v-if="sent" class="note">Открылось письмо на {{ fund.email }}.</p>
      </form>
      <div class="wrap hotline">
        <div>
          <span>Написать о сотрудничестве</span>
          <a class="phone" :href="`mailto:${fund.email}`">{{ fund.email }}</a>
        </div>
        <a class="btn blue" :href="fund.phoneHref">{{ fund.phone }}</a>
      </div>
      <div class="wrap" style="margin-top: 22px">
        <RouterLink class="text-link" to="/reports">Отчёты</RouterLink>
        <RouterLink class="text-link" to="/documents" style="margin-left: 18px">Документы</RouterLink>
        <RouterLink class="text-link" to="/about" style="margin-left: 18px">Команда</RouterLink>
      </div>
    </section>
  </main>
</template>
