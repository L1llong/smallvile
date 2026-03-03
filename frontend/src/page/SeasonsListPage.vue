<script setup>
import {ref, onMounted} from 'vue'
import TheFooter from "@/components/TheFooter.vue";
import {useRouter} from "vue-router";

const seasons = ref([])
const loading = ref(false)
const router = useRouter()

const loadSeasons = async () => {
  loading.value = true;

  try {
    const response = await fetch('http://127.0.0.1:8000/api/seasons')

    if (!response.ok) {
      throw new Error(`Ошибка HTTP: ${response.status}`)
    }

    const data = await response.json()

    seasons.value = data

  } catch (error) {
    console.error('Ошибка загрузки сезонов:', error)
  } finally {
    loading.value = false;
  }

}

const handleSeasonClick = (seasonNumber) => {
  router.push(`/watch/season/${seasonNumber}`)
}

onMounted(() => {
  loadSeasons()
})

</script>

<template>
  <section class="mt-4 bg-hero flex flex-col min-h-screen gap-8">
    <div class="content-container flex-1 ">
      <div v-if="loading">
        Загрузка сезонов
      </div>
      <div v-else>
        <h1 class="mb-4 text-2xl font-bold">
          Список сезонов
        </h1>
        <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div
            v-for="season in seasons"
            :key="season.id"
            class="cursor-pointer rounded-lg bg-gray-800 p-4 transition season-card hover:bg-gray-700"
            @click="handleSeasonClick(season.seasonNumber)"
          >
            <img
              v-if="season.posterUrl"
              :src="'/src' + season.posterUrl"
              :alt="season.title"
              class="mb-4 h-99 w-full rounded object-contain"
            >
            <div
              v-else
              class="mb-4 flex h-64 w-full items-center justify-center rounded bg-gray-700"
            >
              <span>
                Нет постера
              </span>
            </div>
            <h3 class="mb-2 text-xl font-semibold">
              {{ season.title }}
            </h3>
            <p class="mb-2 text-sm text-gray-400">
              Год: {{ season.year }}
            </p>
            <p class="text-gray-300 line-clamp-3">
              {{ season.description }}
            </p>
            <p class="mt-2 text-sm text-gray-400">
              Эпизодов: {{ season.episodeIds.length }}
            </p>
          </div>
        </div>
      </div>
    </div>
    <TheFooter/>
  </section>
</template>

<style scoped>

</style>
