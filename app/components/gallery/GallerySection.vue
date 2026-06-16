<script setup lang="ts">
defineProps<{
  title: string
  description?: string
}>()
</script>

<template>
  <section class="flex flex-col gap-3">
    <div>
      <h2 class="text-sm font-semibold text-highlighted">{{ title }}</h2>
      <p v-if="description" class="text-xs text-muted">{{ description }}</p>
    </div>
    <div class="flex flex-wrap items-start gap-3 rounded-lg border border-default bg-default p-5">
      <slot />
    </div>
  </section>
</template>
