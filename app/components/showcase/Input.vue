<script setup lang="ts">
const colors = ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'] as const
const variants = ['outline', 'soft', 'subtle', 'ghost', 'none'] as const
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const

const agentName = ref('')
const sessionId = ref('')
const searchQuery = ref('trace:')
const jobToken = ref('')
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Variants">
      <div class="flex w-full max-w-sm flex-col gap-3">
        <UInput
          v-for="v in variants"
          :key="v"
          :variant="v"
          :placeholder="`variant: ${v}`"
        />
      </div>
    </GallerySection>

    <GallerySection title="Colors">
      <div class="flex w-full max-w-sm flex-col gap-3">
        <UInput
          v-for="c in colors"
          :key="c"
          :color="c"
          variant="outline"
          :placeholder="`color: ${c}`"
          highlight
        />
      </div>
    </GallerySection>

    <GallerySection title="Sizes">
      <div class="flex w-full max-w-sm flex-col gap-3">
        <UInput
          v-for="s in sizes"
          :key="s"
          :size="s"
          :placeholder="`size: ${s}`"
        />
      </div>
    </GallerySection>

    <GallerySection title="With icons">
      <div class="flex w-full max-w-sm flex-col gap-3">
        <UInput
          leading-icon="i-material-symbols-search"
          placeholder="Search traces, events, sessions…"
          v-model="searchQuery"
        />
        <UInput
          leading-icon="i-material-symbols-smart-toy-outline"
          placeholder="Agent name"
          v-model="agentName"
        />
        <UInput
          leading-icon="i-material-symbols-key-outline"
          trailing-icon="i-material-symbols-content-copy-outline"
          placeholder="Job token"
          v-model="jobToken"
          type="password"
        />
      </div>
    </GallerySection>

    <GallerySection title="States">
      <div class="flex w-full max-w-sm flex-col gap-3">
        <UInput placeholder="Normal" />
        <UInput placeholder="Disabled" disabled />
        <UInput placeholder="Required field" required color="error" highlight />
        <UInput placeholder="Autofocused" :autofocus="false" />
      </div>
    </GallerySection>

    <GallerySection title="Realistic usage">
      <div class="flex w-full max-w-sm flex-col gap-4">
        <div class="flex flex-col gap-1">
          <label class="text-sm font-medium text-highlighted">Session ID</label>
          <UInput
            v-model="sessionId"
            leading-icon="i-material-symbols-id-card-outline"
            placeholder="sess_0xdeadbeef"
            color="primary"
          />
        </div>
        <div class="flex flex-col gap-1">
          <label class="text-sm font-medium text-highlighted">Runtime filter</label>
          <UInput
            v-model="searchQuery"
            leading-icon="i-material-symbols-filter-list"
            trailing-icon="i-material-symbols-tune"
            placeholder="trace: OR event: OR lease:"
            size="md"
          />
        </div>
      </div>
    </GallerySection>
  </div>
</template>
