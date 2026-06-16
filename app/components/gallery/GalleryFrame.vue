<script setup lang="ts">
defineProps<{
  height?: string
}>()
</script>

<template>
  <!--
    Bounded preview for full-viewport layout shells (e.g. dashboard panels).
    `transform-gpu` establishes a CSS containing block so the component's
    fixed/absolute internals stay inside this frame instead of escaping to the
    viewport; `overflow-hidden` clips the result to a tidy preview box.
  -->
  <div
    class="relative isolate w-full transform-gpu overflow-hidden rounded-lg border border-default bg-default"
    :style="{ height: height ?? '22rem' }"
  >
    <slot />
  </div>
</template>
