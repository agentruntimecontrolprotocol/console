<script setup lang="ts">
const route = useRoute()
const slug = computed(() => String(route.params.slug))
const entry = computed(() => galleryEntryBySlug(slug.value))

const loader = computed(() => (entry.value ? showcaseLoaderFor(entry.value.name) : undefined))
const Showcase = computed(() =>
  loader.value ? defineAsyncComponent(loader.value as never) : null,
)

const index = computed(() => galleryEntries.findIndex((e) => e.slug === slug.value))
const prev = computed(() => (index.value > 0 ? galleryEntries[index.value - 1] : null))
const next = computed(() =>
  index.value >= 0 && index.value < galleryEntries.length - 1
    ? galleryEntries[index.value + 1]
    : null,
)
</script>

<template>
  <div class="mx-auto flex max-w-5xl flex-col gap-6">
    <div class="flex items-center gap-2 text-sm">
      <NuxtLink to="/components" class="text-muted transition-colors hover:text-default">
        Components
      </NuxtLink>
      <UIcon name="i-material-symbols-chevron-right" class="size-4 text-dimmed" />
      <span class="font-medium">{{ entry?.name ?? slug }}</span>
    </div>

    <div v-if="entry" class="flex items-end justify-between">
      <div>
        <h1 class="text-2xl font-semibold tracking-tight">{{ entry.name }}</h1>
        <code class="text-xs text-muted">&lt;U{{ entry.name }} /&gt;</code>
      </div>
      <UBadge color="neutral" variant="soft">{{ entry.category }}</UBadge>
    </div>

    <component :is="Showcase" v-if="Showcase" />

    <UCard v-else>
      <div class="flex flex-col items-center gap-3 py-12 text-center">
        <UIcon name="i-material-symbols-construction" class="size-8 text-muted" />
        <p class="text-sm text-muted">
          Showcase for <code>&lt;U{{ entry?.name ?? slug }} /&gt;</code> isn't built yet.
        </p>
      </div>
    </UCard>

    <div class="flex items-center justify-between border-t border-default pt-4">
      <UButton
        v-if="prev"
        :to="`/components/${prev.slug}`"
        variant="ghost"
        color="neutral"
        icon="i-material-symbols-arrow-back"
      >
        {{ prev.name }}
      </UButton>
      <span v-else />
      <UButton
        v-if="next"
        :to="`/components/${next.slug}`"
        variant="ghost"
        color="neutral"
        trailing-icon="i-material-symbols-arrow-forward"
      >
        {{ next.name }}
      </UButton>
    </div>
  </div>
</template>
