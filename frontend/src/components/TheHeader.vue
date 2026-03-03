<script setup>

import {useRoute} from "vue-router";

const route = useRoute()

const isActiveRoute = (routeName) => {
  return route.name === routeName
}
</script>

<template>
  <header>
    <div class="flex items-center justify-between py-5 text-base content-container">
      <router-link
        to="/"
        class="flex items-center gap-2 hover:opacity-80 transition-opacity"
      >
        <img src="@/images/logo.svg" alt="Smallville Logo">
      </router-link>
      <nav>
        <ul class="flex gap-4">
          <li>
            <router-link
              to="/"
              href="#"
              :class="[isActiveRoute('home') ? 'pb-1  border-b-2 border-white' : 'pb-1 hover:border-b-2 hover:border-white']"
            >
              Сезоны
            </router-link>
          </li>
          <li>
            <router-link
              to="/news"
              href="#"
              :class="[isActiveRoute('news') ? 'pb-1 border-b-2 border-white' : 'pb-1 hover:border-b-2 hover:border-white']"
            >
              Новости
            </router-link>
          </li>
          <li>
            <router-link
              to="/actors"
              href="#"
              :class="[isActiveRoute('actors') ? 'pb-1  border-b-2 border-white' : 'pb-1 hover:border-b-2 hover:border-white']"
            >
              Актеры
            </router-link>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>

<style scoped>

</style>
