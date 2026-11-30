<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { fund, programs } from '../data/site'
import {
  loadMixplatForm,
  loadMixplatSms,
  loadMixplatSubscribers,
  mixplatFormId,
  mixplatSmsId,
  mixplatSubscribersId,
  mixplatTargetId,
} from '../mixplat'

const route = useRoute()
const goals = [{ slug: 'fund', title: 'Уставные проекты фонда' }, ...programs]
const goal = ref(goals.some((item) => item.slug === route.query.goal) ? route.query.goal : 'fund')
const goalTitle = computed(() => goals.find((item) => item.slug === goal.value)?.title)
const purpose = computed(() =>
  goal.value === 'fund' ? fund.purpose : `Благотворительное пожертвование. Проект: ${goalTitle.value}. НДС не облагается.`,
)

watch(
  () => route.query.goal,
  (value) => {
    if (goals.some((item) => item.slug === value)) goal.value = value
  },
)

const copied = ref(false)

async function copyPurpose() {
  const text = `${purpose.value} ИНН ${fund.inn}, счёт ${fund.account}`
  try {
    await navigator.clipboard.writeText(text)
    copied.value = true
  } catch {
    copied.value = false
  }
}

onMounted(() => {
  loadMixplatForm()
  loadMixplatSms()
  loadMixplatSubscribers()
})
</script>

<template>
  <main>
    <header class="page-hero wrap">
      <h1>Помочь фонду деньгами.</h1>
      <p class="lede">
        Разовый перевод или ежемесячная поддержка. Карта и СБП списываются через Mixplat.
        SMS и банковский перевод — рядом. Пожертвование через Ozon подключаем для компаний и покупателей по письму.
      </p>
    </header>
    <section class="section">
      <div class="wrap split">
        <div class="paper">
          <h2>Онлайн-пожертвование</h2>
          <div
            :id="mixplatFormId"
            class="mixplat-slot"
            data-type="mixplat-form"
            :data-tid="mixplatTargetId"
            data-d7wl-dispatched="true"
          ></div>
          <h2>SMS</h2>
          <div
            :id="mixplatSmsId"
            class="mixplat-slot"
            data-type="mixplat-info-block"
            data-d7wl-dispatched="true"
          ></div>
          <h2>Договоры оферты операторов</h2>
          <p>МТС и другие операторы связи. Ссылки на оферты открываются в блоке ниже.</p>
          <div
            :id="mixplatSubscribersId"
            class="mixplat-slot"
            data-type="mixplat-info-block"
            data-d7wl-dispatched="true"
          ></div>
          <p>
            <RouterLink class="text-link" to="/legal">Публичная оферта о заключении договора пожертвования</RouterLink>
          </p>
          <p>
            <a class="text-link" href="https://cfek.ru/privacy-policy/" target="_blank" rel="noreferrer">
              Политика в отношении обработки персональных данных
            </a>
          </p>
        </div>
        <form class="paper" @submit.prevent>
          <h2>Перевод по реквизитам</h2>
          <label class="field">
            <span>Цель сбора</span>
            <select v-model="goal">
              <option v-for="item in goals" :key="item.slug" :value="item.slug">{{ item.title }}</option>
            </select>
          </label>
          <div class="requisites">
            <div><span>Получатель</span><b>{{ fund.legalName }}</b></div>
            <div><span>ИНН</span><b>{{ fund.inn }}</b></div>
            <div><span>Счёт</span><b>{{ fund.account }}</b></div>
            <div><span>Банк</span><b>{{ fund.bank }}</b></div>
            <div><span>БИК</span><b>{{ fund.bik }}</b></div>
            <div><span>Корр. счёт</span><b>{{ fund.corr }}</b></div>
            <div><span>Назначение</span><b>{{ purpose }}</b></div>
          </div>
          <div style="display: flex; gap: 10px; flex-wrap: wrap; margin-top: 18px">
            <button class="btn" type="button" @click="copyPurpose">
              {{ copied ? 'Реквизиты скопированы' : 'Скопировать реквизиты' }}
            </button>
          </div>
          <p class="note">Счёт открыт {{ fund.accountOpened }}.</p>
          <h2 style="margin-top: 28px">Ozon</h2>
          <p>
            Сервис доната Ozon подключается для продавцов и покупателей площадки.
            Напишите, если хотите направить пожертвование оттуда:
            <a :href="`mailto:${fund.email}`">{{ fund.email }}</a>.
          </p>
        </form>
      </div>
    </section>
  </main>
</template>
