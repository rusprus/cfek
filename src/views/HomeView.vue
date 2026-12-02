<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { asset, events, fund, news, press, programs, stats, voices, wards } from '../data/site'
import { loadMixplatStat, mixplatStatId } from '../mixplat'
import { loadVkPosts, newsDate, newsImage } from '../vk'

const story = ref(0)
const vkPosts = ref([])
const vkHost = ref(null)
const vkWidth = ref(0)
const vkHeight = 420
let timer
let vkObserver

const vkWidgetSrc = computed(() => {
  if (!vkWidth.value) return ''
  const params = new URLSearchParams({
    gid: String(fund.vkGroup),
    mode: '4',
    wide: '1',
    width: String(vkWidth.value),
    height: String(vkHeight),
  })
  return `https://vk.com/widget_community.php?${params}`
})

function syncVkWidth() {
  const width = vkHost.value?.clientWidth
  if (!width) return
  const next = Math.max(220, Math.round(width))
  if (next !== vkWidth.value) vkWidth.value = next
}

onMounted(async () => {
  loadMixplatStat()
  vkPosts.value = await loadVkPosts()
  syncVkWidth()
  if (typeof ResizeObserver !== 'undefined' && vkHost.value) {
    vkObserver = new ResizeObserver(syncVkWidth)
    vkObserver.observe(vkHost.value)
  }
  timer = setInterval(() => {
    story.value = (story.value + 1) % wards.length
  }, 7000)
})
onBeforeUnmount(() => {
  clearInterval(timer)
  vkObserver?.disconnect()
})

function showStory(index) {
  story.value = index
}
</script>

<template>
  <main>
    <section class="hero" style="padding-bottom: 0">
      <div class="wrap">
        <div class="hero-card">
          <img :src="asset('media/hero-children.jpg')" alt="Дети с шариками фонда «Энергия Доброты»" />
          <div class="hero-copy">
            <p class="kicker">больше 13 лет рядом</p>
            <h1><span>Доброта</span> делает мир теплее</h1>
            <p>
              Поддерживаем детей с онкологическими заболеваниями, развиваем донорство костного мозга
              и помогаем людям в трудной жизненной ситуации.
            </p>
            <div class="hero-actions">
              <RouterLink class="btn" to="/donate">♥ Помочь сейчас</RouterLink>
              <RouterLink class="btn ghost" to="/about">Узнать больше</RouterLink>
            </div>
          </div>
        </div>
        <div class="stats">
          <article v-for="item in stats" :key="item.label" class="stat">
            <b>{{ item.value }}</b>
            <span>{{ item.label }}</span>
          </article>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <div class="center">
          <p class="kicker">чем мы помогаем</p>
          <h2>Проекты</h2>
          <p class="lede">Семь проектов фонда. В каждом можно прочитать, как устроена помощь.</p>
        </div>
        <div class="dir-grid">
          <RouterLink v-for="item in programs" :key="item.slug" class="dir-card" :to="`/programs/${item.slug}`">
            <h3>{{ item.title }}</h3>
            <p>{{ item.lead }}</p>
            <span class="more">подробнее →</span>
          </RouterLink>
        </div>
      </div>
    </section>

    <svg class="wave-top" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 60 C 240 0 480 0 720 40 S 1200 100 1440 30 V90 H0Z" fill="#1f45a8"/></svg>
    <section class="deep">
      <div class="wrap split story">
        <div class="blob-photo">
          <img :src="wards[story].image" :alt="wards[story].name" />
        </div>
        <div>
          <p class="story-meta">история, которую можно продолжить</p>
          <h3>{{ wards[story].name }}</h3>
          <p>{{ wards[story].lead || 'Подопечный фонда. Отдельного текста истории на карточке нет.' }}</p>
          <p><RouterLink class="text-link" :to="`/wards/${wards[story].slug}`">Открыть карточку</RouterLink></p>
          <div class="hero-actions">
            <RouterLink class="btn warm" to="/donate">Помочь</RouterLink>
            <RouterLink class="btn ghost" to="/wards">Все подопечные</RouterLink>
          </div>
          <div class="story-dots">
            <button
              v-for="(item, index) in wards"
              :key="item.slug"
              type="button"
              :class="{ on: index === story }"
              :aria-label="item.name"
              @click="showStory(index)"
            >
              <img :src="item.image" :alt="item.name" />
            </button>
          </div>
        </div>
      </div>
    </section>
    <svg class="wave-bot" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0 H1440 V40 C 1200 100 960 90 720 50 S 240 0 0 60Z" fill="#142d78"/></svg>

    <section class="section" style="padding-top: 0">
      <div class="wrap">
        <div class="section-head">
          <h2>Отзывы и цитаты</h2>
          <RouterLink class="text-link" to="/press">СМИ</RouterLink>
        </div>
        <div class="quotes">
          <blockquote v-for="item in voices" :key="item.href" class="quote">
            <q>{{ item.text }}</q>
            <p><b>{{ item.name }}</b>, {{ item.role }}</p>
            <a class="text-link" :href="item.href" target="_blank" rel="noreferrer">Запись интервью</a>
          </blockquote>
          <div class="press-mini">
            <a v-for="item in press.slice(0, 4)" :key="item.href" :href="item.href" target="_blank" rel="noreferrer">
              {{ item.title }}
            </a>
          </div>
        </div>
      </div>
    </section>

    <section class="section" style="padding-top: 0">
      <div class="wrap">
        <div class="center">
          <p class="kicker">свежие новости</p>
          <h2>Добрые дела</h2>
        </div>
        <div class="news-cards polas">
          <component
            :is="item.url ? 'a' : 'RouterLink'"
            v-for="item in (vkPosts.length ? vkPosts : news).slice(0, 5)"
            :key="item.id || item.slug"
            class="news-card"
            :href="item.url || undefined"
            :to="item.url ? undefined : `/news/${item.slug}`"
            :target="item.url ? '_blank' : undefined"
            :rel="item.url ? 'noreferrer' : undefined"
          >
            <span v-if="newsImage(item)" class="news-photo">
              <img :src="newsImage(item)" :alt="item.title" />
            </span>
            <div class="card-body">
              <p class="muted">{{ newsDate(item.date) }}</p>
              <h3>{{ item.title }}</h3>
            </div>
          </component>
        </div>
        <p class="news-more center">
          <RouterLink class="text-link" to="/news">Все новости</RouterLink>
        </p>
        <div class="cta">
          <div>
            <p class="kicker">пожертвование</p>
            <h2>Станьте частью тепла</h2>
            <p class="lede">Разовый перевод или ежемесячная поддержка приходят на счёт фонда через Mixplat.</p>
            <RouterLink class="btn" to="/donate">Пожертвовать</RouterLink>
          </div>
        </div>
      </div>
      <div class="wrap news-grid" style="margin-top: 36px">
        <div>
          <h2>События</h2>
          <article v-for="item in events.filter((event) => event.upcoming)" :key="item.id" class="way" style="margin-top: 16px">
            <p class="muted">{{ item.when }}</p>
            <h3>{{ item.title }}</h3>
            <p>{{ item.text }}</p>
            <RouterLink class="text-link" :to="`/events#${item.id}`">Регистрация</RouterLink>
          </article>
        </div>
        <div>
          <h2>ВКонтакте</h2>
          <p class="lede">Анонсы акций совпадают с лентой сообщества, а не с отдельной редакцией сайта.</p>
          <div ref="vkHost" class="vk-host">
            <iframe
              v-if="vkWidgetSrc"
              class="vk-frame"
              title="Записи сообщества Энергия Доброты"
              :src="vkWidgetSrc"
            ></iframe>
          </div>
          <p style="margin-top: 12px">
            <a class="text-link" :href="fund.vk" target="_blank" rel="noreferrer">Открыть vk.com/cfekru</a>
          </p>
        </div>
      </div>
    </section>

    <section class="section thanks-section">
      <div class="wrap thanks-block">
        <div class="center">
          <p class="kicker">онлайн</p>
          <h2>Мы благодарим</h2>
          <p class="lede">Список обновляется сразу после платежа. Имена и почта показаны так, как их отдаёт платёжный сервис.</p>
        </div>
        <div :id="mixplatStatId" class="mixplat-slot thanks" data-type="mixplat-stat" data-d7wl-dispatched="true"></div>
      </div>
    </section>
  </main>
</template>
