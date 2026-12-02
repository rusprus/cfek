<script setup>
import { useRoute } from 'vue-router'
import { asset } from '../data/site'
import { menu, menuActive } from '../data/nav'
import { openMenu } from '../menu'

const route = useRoute()
</script>

<template>
  <header class="site-header">
    <RouterLink class="brand-lockup" to="/">
      <img :src="asset('media/logo-t.png')" alt="Энергия Доброты — благотворительный фонд" />
    </RouterLink>
    <nav class="main-nav" aria-label="Разделы">
      <RouterLink
        v-for="item in menu"
        :key="item.to"
        class="nav-link"
        :class="{ btn: item.button, 'donate-btn': item.button, 'is-active': menuActive(route.path, item) }"
        :to="item.to"
      >
        {{ item.label }}
      </RouterLink>
    </nav>
    <button class="menu-btn" type="button" aria-label="Меню" @click="openMenu"><span></span></button>
  </header>
</template>
