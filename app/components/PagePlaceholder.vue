<script setup lang="ts">
defineProps<{
  title: string
  icon: string
  description?: string
}>()
</script>

<template>
  <div class="mx-auto flex max-w-5xl flex-col gap-6">
    <div>
      <h1 class="text-2xl font-semibold tracking-tight">{{ title }}</h1>
      <p v-if="description" class="mt-1 text-sm text-muted">{{ description }}</p>
    </div>

    <UCard>
      <div class="flex flex-col items-center gap-3 py-12 text-center">
        <UIcon :name="icon" class="size-10 text-muted" />
        <p class="text-sm text-muted">Not built yet — design this screen here.</p>
      </div>
    </UCard>
  </div>
</template>
