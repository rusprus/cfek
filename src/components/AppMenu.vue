<script setup>
import { useRoute } from 'vue-router'
import { menu, menuActive } from '../data/nav'
import { ui, closeMenu } from '../menu'

const route = useRoute()
</script>

<template>
  <div v-if="ui.menuOpen" class="menu-layer">
    <header>
      <strong>Энергия Доброты</strong>
      <button type="button" @click="closeMenu">Закрыть</button>
    </header>
    <nav class="menu-grid" aria-label="Разделы">
      <RouterLink
        v-for="item in menu"
        :key="item.to"
        :class="{ 'menu-donate': item.button, 'is-active': menuActive(route.path, item) }"
        :to="item.to"
        @click="closeMenu"
      >
        {{ item.label }}
      </RouterLink>
    </nav>
  </div>
</template>
