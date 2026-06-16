<script setup lang="ts">
const colors = ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'] as const
const variants = ['outline', 'soft', 'subtle', 'ghost', 'none'] as const
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const

const jobNotes = ref('')
const sessionLog = ref('Session started at 2026-06-15T00:00:00Z\nAgent runtime v2.4.1 initialized.\nLease acquired: ttl=300s')
const agentPrompt = ref('')
const traceInput = ref('')
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Variants">
      <div class="flex w-full max-w-lg flex-col gap-3">
        <UTextarea
          v-for="v in variants"
          :key="v"
          :variant="v"
          :placeholder="`${v} — describe the agent task`"
        />
      </div>
    </GallerySection>

    <GallerySection title="Colors">
      <div class="flex w-full max-w-lg flex-col gap-3">
        <UTextarea
          v-for="c in colors"
          :key="c"
          :color="c"
          variant="outline"
          :placeholder="`${c} — runtime event notes`"
          :highlight="true"
        />
      </div>
    </GallerySection>

    <GallerySection title="Sizes">
      <div class="flex w-full max-w-lg flex-col gap-3">
        <UTextarea
          v-for="s in sizes"
          :key="s"
          :size="s"
          :placeholder="`${s} — job description`"
        />
      </div>
    </GallerySection>

    <GallerySection title="States">
      <div class="flex w-full max-w-lg flex-col gap-3">
        <UTextarea placeholder="Default — enter a trace payload" />
        <UTextarea placeholder="Disabled — session locked" disabled />
        <UTextarea
          placeholder="Required — agent instruction set"
          required
          color="error"
          highlight
        />
        <UTextarea
          placeholder="Highlighted — active lease context"
          highlight
          color="primary"
        />
      </div>
    </GallerySection>

    <GallerySection title="Auto-resize">
      <div class="flex w-full max-w-lg flex-col gap-3">
        <UTextarea
          v-model="agentPrompt"
          autoresize
          :rows="2"
          :maxrows="8"
          placeholder="Type an agent prompt — textarea grows automatically…"
        />
      </div>
    </GallerySection>

    <GallerySection title="With icons">
      <div class="flex w-full max-w-lg flex-col gap-3">
        <UTextarea
          v-model="jobNotes"
          placeholder="Add notes to this job run…"
          leading-icon="i-material-symbols-edit-note-outline"
        />
        <UTextarea
          v-model="traceInput"
          placeholder="Paste trace JSON payload…"
          trailing-icon="i-material-symbols-data-object"
        />
      </div>
    </GallerySection>

    <GallerySection title="Realistic usage — session log">
      <div class="flex w-full max-w-lg flex-col gap-3">
        <UTextarea
          v-model="sessionLog"
          :rows="5"
          color="neutral"
          variant="soft"
          autoresize
          :maxrows="12"
          leading-icon="i-material-symbols-terminal"
          placeholder="No log entries yet…"
        />
      </div>
    </GallerySection>
  </div>
</template>
