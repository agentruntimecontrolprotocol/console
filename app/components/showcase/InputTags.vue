<script setup lang="ts">
const colors = ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'] as const
const variants = ['outline', 'soft', 'subtle', 'ghost'] as const
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const

const colorTags = ref<string[]>(['runtime', 'agent'])
const variantTags = ref<string[]>(['session', 'lease'])
const sizeTags = ref<string[]>(['trace', 'event'])
const jobTags = ref<string[]>(['gpu', 'batch', 'priority-high'])
const pasteTags = ref<string[]>(['ingest', 'transform'])
const disabledTags = ref<string[]>(['archived', 'read-only'])
const highlightTags = ref<string[]>(['active'])
const maxTags = ref<string[]>(['agent-a', 'agent-b', 'agent-c'])
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Variants">
      <div class="flex w-full max-w-md flex-col gap-3">
        <UInputTags
          v-for="v in variants"
          :key="v"
          v-model="variantTags"
          :variant="v"
          :placeholder="`${v} — type a tag`"
        />
      </div>
    </GallerySection>

    <GallerySection title="Colors">
      <div class="flex w-full max-w-md flex-col gap-3">
        <UInputTags
          v-for="c in colors"
          :key="c"
          v-model="colorTags"
          :color="c"
          :placeholder="`${c}`"
        />
      </div>
    </GallerySection>

    <GallerySection title="Sizes">
      <div class="flex w-full max-w-md flex-col gap-3">
        <UInputTags
          v-for="s in sizes"
          :key="s"
          v-model="sizeTags"
          :size="s"
          :placeholder="`size ${s}`"
        />
      </div>
    </GallerySection>

    <GallerySection title="States">
      <div class="flex w-full max-w-md flex-col gap-3">
        <UInputTags
          v-model="disabledTags"
          disabled
          placeholder="Disabled — no edits allowed"
        />
        <UInputTags
          v-model="highlightTags"
          highlight
          color="primary"
          placeholder="Highlighted focus ring"
        />
        <UInputTags
          v-model="maxTags"
          :max="3"
          color="warning"
          placeholder="Max 3 agents"
        />
      </div>
    </GallerySection>

    <GallerySection title="With icon & paste support">
      <div class="flex w-full max-w-md flex-col gap-3">
        <UInputTags
          v-model="jobTags"
          leading-icon="i-material-symbols-label-outline"
          placeholder="Tag this job…"
          add-on-paste
          color="primary"
          variant="soft"
        />
        <UInputTags
          v-model="pasteTags"
          leading-icon="i-material-symbols-hub-outline"
          trailing-icon="i-material-symbols-keyboard-return"
          placeholder="Paste comma-separated pipeline stages"
          add-on-paste
          delimiter=","
          color="secondary"
          variant="subtle"
        />
      </div>
    </GallerySection>

    <GallerySection title="Realistic usage — job label filter">
      <div class="w-full max-w-md space-y-2">
        <p class="text-sm text-dimmed">Filter runtime jobs by label</p>
        <UInputTags
          v-model="jobTags"
          leading-icon="i-material-symbols-filter-alt-outline"
          placeholder="Add label filter…"
          add-on-tab
          add-on-paste
          color="primary"
          size="lg"
        />
        <p class="text-xs text-dimmed">
          Active filters: <span class="font-mono">{{ jobTags.join(', ') || 'none' }}</span>
        </p>
      </div>
    </GallerySection>
  </div>
</template>
