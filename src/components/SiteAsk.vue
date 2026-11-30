<script setup>
import { ref } from 'vue'
import { fund } from '../data/site'

const open = ref(false)
const answer = ref(null)

const prompts = [
  {
    q: 'Как пожертвовать?',
    a: 'Карта, СБП и ежемесячная поддержка проходят через Mixplat. SMS — на номер из блока на странице пожертвования. Банковский перевод — по реквизитам на той же странице. Компании и покупатели Ozon могут подключить пожертвование через сервис Ozon: напишите на почту фонда.',
  },
  {
    q: 'Какие оферты я принимаю?',
    a: 'Платёж означает согласие с публичной офертой о договоре пожертвования и с политикой обработки персональных данных. SMS-платёж дополнительно принимает оферты операторов: МТС, билайн, МегаФон и других — ссылки стоят в разделе «Как помочь».',
  },
  {
    q: 'Куда приехать на встречу?',
    a: `${fund.meetings} Телефон: ${fund.phone}. Офис фонда: ${fund.address}.`,
  },
  {
    q: 'Как стать партнёром?',
    a: 'На странице «Партнёрам» есть форма: сбор среди сотрудников, корпоративное волонтёрство или прямая поддержка проекта.',
  },
]

function ask(item) {
  answer.value = item
}
</script>

<template>
  <div class="ask">
    <button class="ask-toggle" type="button" :aria-expanded="open" @click="open = !open">
      {{ open ? 'Закрыть чат' : 'Чат' }}
    </button>
    <section v-if="open" class="ask-panel" aria-label="Чат фонда">
      <h2>Чат фонда</h2>
      <p>Короткие ответы по сайту. Написать человеку можно во ВКонтакте.</p>
      <div class="ask-prompts">
        <button v-for="item in prompts" :key="item.q" type="button" @click="ask(item)">{{ item.q }}</button>
      </div>
      <p v-if="answer" class="ask-answer"><b>{{ answer.q }}</b> {{ answer.a }}</p>
      <p class="ask-links">
        <a :href="fund.vkWrite" target="_blank" rel="noreferrer">Написать во ВКонтакте</a>
        <RouterLink to="/help">Как помочь</RouterLink>
      </p>
    </section>
  </div>
</template>
