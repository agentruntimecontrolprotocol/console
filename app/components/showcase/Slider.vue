<script setup lang="ts">
const colors = ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'] as const
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const

const cpuUsage = ref(42)
const memoryUsage = ref(68)
const concurrency = ref([2, 8])
const traceDepth = ref(3)
const rateLimit = ref(75)
const disabled = ref(30)
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Colors">
      <div class="flex w-full max-w-sm flex-col gap-4">
        <USlider
          v-for="c in colors"
          :key="c"
          :color="c"
          :default-value="55"
        />
      </div>
    </GallerySection>

    <GallerySection title="Sizes">
      <div class="flex w-full max-w-sm flex-col gap-4">
        <USlider
          v-for="s in sizes"
          :key="s"
          :size="s"
          :default-value="50"
        />
      </div>
    </GallerySection>

    <GallerySection title="States">
      <div class="flex w-full max-w-sm flex-col gap-4">
        <div>
          <p class="mb-1 text-xs text-[var(--ui-text-muted)]">Default</p>
          <USlider :default-value="40" />
        </div>
        <div>
          <p class="mb-1 text-xs text-[var(--ui-text-muted)]">With tooltip</p>
          <USlider :default-value="60" :tooltip="true" />
        </div>
        <div>
          <p class="mb-1 text-xs text-[var(--ui-text-muted)]">Disabled</p>
          <USlider v-model="disabled" disabled />
        </div>
        <div>
          <p class="mb-1 text-xs text-[var(--ui-text-muted)]">Inverted</p>
          <USlider :default-value="70" inverted color="warning" />
        </div>
      </div>
    </GallerySection>

    <GallerySection title="Range (two thumbs)">
      <div class="flex w-full max-w-sm flex-col gap-2">
        <div class="flex justify-between text-xs text-[var(--ui-text-muted)]">
          <span>Min concurrency</span>
          <span>{{ concurrency[0] }} – {{ concurrency[1] }} workers</span>
        </div>
        <USlider
          v-model="concurrency"
          :min="1"
          :max="16"
          :step="1"
          color="secondary"
          tooltip
        />
      </div>
    </GallerySection>

    <GallerySection title="Realistic usage — Runtime resource controls">
      <div class="flex w-full max-w-md flex-col gap-6 rounded-lg border border-[var(--ui-border)] p-4">
        <div class="flex flex-col gap-2">
          <div class="flex items-center justify-between">
            <span class="flex items-center gap-1 text-sm font-medium">
              <UIcon name="i-material-symbols-memory-outline" class="size-4" />
              CPU budget
            </span>
            <UBadge :color="cpuUsage > 80 ? 'error' : 'success'" variant="soft" size="xs">
              {{ cpuUsage }}%
            </UBadge>
          </div>
          <USlider v-model="cpuUsage" :min="5" :max="100" :step="5" :color="cpuUsage > 80 ? 'error' : 'success'" tooltip />
        </div>

        <div class="flex flex-col gap-2">
          <div class="flex items-center justify-between">
            <span class="flex items-center gap-1 text-sm font-medium">
              <UIcon name="i-material-symbols-storage-outline" class="size-4" />
              Memory limit
            </span>
            <UBadge :color="memoryUsage > 75 ? 'warning' : 'info'" variant="soft" size="xs">
              {{ memoryUsage }}%
            </UBadge>
          </div>
          <USlider v-model="memoryUsage" :min="10" :max="100" :step="5" :color="memoryUsage > 75 ? 'warning' : 'info'" tooltip />
        </div>

        <div class="flex flex-col gap-2">
          <div class="flex items-center justify-between">
            <span class="flex items-center gap-1 text-sm font-medium">
              <UIcon name="i-material-symbols-network-check-outline" class="size-4" />
              Rate limit (req/s)
            </span>
            <UBadge color="neutral" variant="outline" size="xs">{{ rateLimit }} rps</UBadge>
          </div>
          <USlider v-model="rateLimit" :min="1" :max="200" :step="1" color="primary" tooltip />
        </div>

        <div class="flex flex-col gap-2">
          <div class="flex items-center justify-between">
            <span class="flex items-center gap-1 text-sm font-medium">
              <UIcon name="i-material-symbols-account-tree-outline" class="size-4" />
              Trace depth
            </span>
            <UBadge color="neutral" variant="outline" size="xs">{{ traceDepth }} levels</UBadge>
          </div>
          <USlider v-model="traceDepth" :min="1" :max="10" :step="1" color="secondary" :tooltip="true" />
        </div>
      </div>
    </GallerySection>
  </div>
</template>
