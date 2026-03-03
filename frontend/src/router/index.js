import {createRouter, createWebHistory} from "vue-router";
import SeasonsListPage from "@/page/SeasonsListPage.vue";
import WatchingPage from "@/page/WatchingPage.vue";
import ActorsPage from "@/page/ActorsPage.vue";
import NewsPage from "@/page/NewsPage.vue";

const routes = [
  {
    path: '/',
    name: 'home',
    component: SeasonsListPage,
  },
  {
    path: '/watch',
    name: 'watch',
    component: WatchingPage,
  },
  {
    path: '/news',
    name: 'news',
    component: NewsPage
  },
  {
    path: '/actors',
    name: 'actors',
    component: ActorsPage
  },
  {
    path: '/watch/season/:id',
    name: 'watch-season',
    component: WatchingPage
  }
]


const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
