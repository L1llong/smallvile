<script setup>
import EpisodeNavigation from "@/components/EpisodeNavigation.vue";
import TheFooter from "@/components/TheFooter.vue";
import {useRoute, useRouter} from "vue-router";
import {onMounted, ref, watch} from "vue";

const route = useRoute()
const router = useRouter()

const seasonId = ref(null)
const currentSeason = ref(null)
const allSeason = ref(null)
const seasonEpisode = ref(null)
const currentEpisode = ref(null)

seasonId.value = route.params.id

const loadSeasonData = async (id) => {

  try {
    const response = await fetch('http://127.0.0.1:8000/api/seasons')

    if (!response.ok) {
      throw new Error(`Ошибка HTTP: ${response.status}`)
    }

    const data = await response.json()

    allSeason.value = data
    currentSeason.value = data.find(season => season.id === parseInt(seasonId.value))

    console.log('allSeason = ', allSeason.value)
    console.log('currentSeason = ', currentSeason.value)

  } catch (error) {
    console.error('Ошибка загрузки данных сезона: ', error)
  } finally {

  }
}

const loadEpisodes = async () => {
  try {

    const response = await fetch('http://127.0.0.1:8000/api/episodes')

    if (!response.ok) {
      throw new Error(`Ошибка HTTP: ${response.status}`)
    }

    const data = await response.json()

    seasonEpisode.value = data.filter(episode => episode.seasonId === currentSeason.value.id)

    console.log('seasonEpisode = ', seasonEpisode.value)

    if (seasonEpisode.value.length > 0) {
      currentEpisode.value = seasonEpisode.value[0]
      console.log('currentEpisode = ', currentEpisode.value)
    }

  } catch (error) {
    console.log('Ошибка загрузки данных сезона: ', error)
  }
}

const handleSeasonClick = (seasonNumber) => {

  const clickSeason = allSeason.value.find(season => season.id === seasonNumber)

  if (clickSeason) {
    currentSeason.value = clickSeason
    currentEpisode.value = null
    router.push(`/watch/season/${seasonNumber}`)
  }
}

const handleEpisodeClick = (episodeId) => {

  const selectedEpisode = seasonEpisode.value.find(episode => episode.id === episodeId)

  if (selectedEpisode) {
    currentEpisode.value = selectedEpisode
    console.log('currentEpisode = ', currentEpisode.value)
  }

}

onMounted(() => {
  loadSeasonData(seasonId.value)
    .then(() => {
      loadEpisodes()
    })
})

watch(
  () => route.params.id, (newId) => {
    seasonId.value = newId
    loadSeasonData(seasonId.value)
      .then(() => {
        loadEpisodes()
      })
  }
)

</script>

<template>
  <main class="mt-4 flex min-h-screen flex-col bg-hero">
    <div class="flex-1 content-container">
      <section class="mb-8">
        <h1 class="text-2xl font-bold">
          Тайны Смолвиля {{ seasonId }} сезон смотреть
        </h1>
      </section>
      <section class="mb-16">
        <div class="mb-4 flex items-center gap-4">
          <label class="font-semibold text-[18px]">
            Сезон
          </label>
          <div class="flex flex-wrap gap-4">
            <button
              v-for="season in allSeason"
              :key="season.id"
              class="px-4 py-2 text-white   rounded hover:bg-[#D71F90] transition cursor-pointer"
              :class="{ 'bg-[#D71F90]' :currentSeason && season.id === currentSeason.id }"
              @click="handleSeasonClick(season.seasonNumber)"
            >
              {{ season.seasonNumber }}
            </button>
          </div>
        </div>
        <div class="mb-2 w-full rounded border-black bg-black h-[561px]">
          <iframe
            v-if="currentEpisode?.videoUrl"
            :src="currentEpisode?.videoUrl"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
            title="Видеоплеер"
            class="h-full w-full"
          ></iframe>
          <div v-else>
            Список эпизодов не найден
          </div>
        </div>
<!--        <EpisodeNavigation class="mb-8"/>-->
        <div class="flex flex-wrap gap-4">
          <button
            v-for="episode in seasonEpisode"
            :key="episode.id"
            class="px-4 py-3 text-white   rounded hover:bg-[#D71F90] transition cursor-pointer"
            :class="{ 'bg-[#D71F90]': currentEpisode && episode.id === currentEpisode.id }"
            @click="handleEpisodeClick(episode.id)"
          >
             {{ episode?.episodeNumber }} cерия
          </button>
        </div>
      </section>
      <section class="mb-16">
        <h1 class="mb-4 text-2xl font-bold">
          {{ currentEpisode?.title }}
        </h1>
        <p class="text-[#848484] whitespace-pre-line leading-relaxed">
          {{ currentEpisode?.description }}
        </p>
      </section>
    </div>
    <TheFooter/>
  </main>
</template>

<style scoped>

</style>
