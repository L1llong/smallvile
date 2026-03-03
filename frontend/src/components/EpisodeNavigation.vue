<script setup>
// Определяем пропсы и события
const props = defineProps({
  hasPrevious: {
    type: Boolean,
    default: false
  },
  hasNext: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['previous', 'next'])

const handlePrevious = () => {
  if (props.hasPrevious) {
    emit('previous')
  }
}

const handleNext = () => {
  if (props.hasNext) {
    emit('next')
  }
}
</script>

<template>
  <div class="flex justify-between">
    <!-- Предыдущая серия -->
    <div
      class="py-4 px-12 rounded transition-colors cursor-pointer"
      :class="hasPrevious ? 'bg-[#181020] hover:bg-[#201829]' : 'bg-gray-700 cursor-not-allowed opacity-50'"
      @click="handlePrevious"
    >
      <div class="flex items-center gap-4">
        <img
          src="@/assets/icon/arrow.svg"
          alt="Предыдущая серия"
          class="rotate-180"
        >
        <label class="cursor-pointer text-base font-medium">
          Предыдущая серия
        </label>
      </div>
    </div>

    <!-- Следующая серия -->
    <div
      class="py-4 px-12 rounded transition-colors cursor-pointer"
      :class="hasNext ? 'bg-[#181020] hover:bg-[#201829]' : 'bg-gray-700 cursor-not-allowed opacity-50'"
      @click="handleNext"
    >
      <div class="flex items-center gap-4">
        <label class="cursor-pointer text-base font-medium">
          Следующая серия
        </label>
        <img
          src="@/assets/icon/arrow.svg"
          alt="Следующая серия"
        >
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Дополнительные стили если нужны */
</style>
