<script setup="">
import TheHeader from "@/components/TheHeader.vue";

</script>

<template>
  <div class="min-h-screen bg-custom-dark font-noto flex flex-col">
    <TheHeader/>
    <main class="flex-1">
      <router-view/>
    </main>
  </div>
</template>


<style scoped>

</style>
