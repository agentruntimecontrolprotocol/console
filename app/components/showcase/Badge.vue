<script setup lang="ts">
const colors = ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'] as const
const variants = ['solid', 'outline', 'soft', 'subtle'] as const
const sizes = ['sm', 'md', 'lg', 'xl'] as const
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Colors">
      <UBadge v-for="c in colors" :key="c" :color="c" class="capitalize">{{ c }}</UBadge>
    </GallerySection>

    <GallerySection title="Variants">
      <UBadge v-for="v in variants" :key="v" :variant="v" class="capitalize">{{ v }}</UBadge>
    </GallerySection>

    <GallerySection title="Sizes">
      <UBadge v-for="s in sizes" :key="s" :size="s">{{ s }}</UBadge>
    </GallerySection>

    <GallerySection title="Job status">
      <UBadge color="info" variant="soft" icon="i-material-symbols-bolt-outline">running</UBadge>
      <UBadge color="success" variant="soft" icon="i-material-symbols-check-circle-outline">completed</UBadge>
      <UBadge color="error" variant="soft" icon="i-material-symbols-error-outline">failed</UBadge>
      <UBadge color="neutral" variant="soft" icon="i-material-symbols-schedule-outline">queued</UBadge>
    </GallerySection>
  </div>
</template>
