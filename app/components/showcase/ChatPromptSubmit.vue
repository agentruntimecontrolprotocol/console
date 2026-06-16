<script setup lang="ts">
import type { ChatStatus } from 'ai'

const statuses: ChatStatus[] = ['ready', 'submitted', 'streaming', 'error']

const colors = ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'] as const
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const

const interactiveStatus = ref<ChatStatus>('ready')

function cycleStatus() {
  const idx = statuses.indexOf(interactiveStatus.value)
  interactiveStatus.value = statuses[(idx + 1) % statuses.length]
}
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Statuses">
      <div class="flex flex-wrap items-center gap-4">
        <div v-for="s in statuses" :key="s" class="flex flex-col items-center gap-1">
          <UChatPromptSubmit :status="s" />
          <span class="text-xs text-[var(--ui-text-muted)] capitalize">{{ s }}</span>
        </div>
      </div>
    </GallerySection>

    <GallerySection title="Colors (ready state)">
      <div class="flex flex-wrap items-center gap-3">
        <UChatPromptSubmit
          v-for="c in colors"
          :key="c"
          status="ready"
          :color="c"
        />
      </div>
    </GallerySection>

    <GallerySection title="Sizes">
      <div class="flex flex-wrap items-center gap-3">
        <UChatPromptSubmit
          v-for="s in sizes"
          :key="s"
          :size="s"
          status="ready"
        />
      </div>
    </GallerySection>

    <GallerySection title="Custom icons per state">
      <div class="flex flex-wrap items-center gap-4">
        <div class="flex flex-col items-center gap-1">
          <UChatPromptSubmit
            status="ready"
            icon="i-material-symbols-send-outline"
            color="primary"
          />
          <span class="text-xs text-[var(--ui-text-muted)]">ready</span>
        </div>
        <div class="flex flex-col items-center gap-1">
          <UChatPromptSubmit
            status="streaming"
            streaming-icon="i-material-symbols-stop-circle-outline"
            streaming-color="warning"
            streaming-variant="soft"
          />
          <span class="text-xs text-[var(--ui-text-muted)]">streaming</span>
        </div>
        <div class="flex flex-col items-center gap-1">
          <UChatPromptSubmit
            status="submitted"
            submitted-icon="i-material-symbols-hourglass-outline"
            submitted-color="info"
            submitted-variant="soft"
          />
          <span class="text-xs text-[var(--ui-text-muted)]">submitted</span>
        </div>
        <div class="flex flex-col items-center gap-1">
          <UChatPromptSubmit
            status="error"
            error-icon="i-material-symbols-refresh"
            error-color="error"
            error-variant="outline"
          />
          <span class="text-xs text-[var(--ui-text-muted)]">error</span>
        </div>
      </div>
    </GallerySection>

    <GallerySection title="Variants (ready state)">
      <div class="flex flex-wrap items-center gap-3">
        <UChatPromptSubmit status="ready" variant="solid" />
        <UChatPromptSubmit status="ready" variant="outline" />
        <UChatPromptSubmit status="ready" variant="soft" />
        <UChatPromptSubmit status="ready" variant="subtle" />
        <UChatPromptSubmit status="ready" variant="ghost" />
      </div>
    </GallerySection>

    <GallerySection title="Interactive — agent dispatch cycle">
      <div class="flex flex-col items-start gap-4">
        <p class="text-sm text-[var(--ui-text-muted)]">
          Current status: <span class="font-semibold capitalize text-[var(--ui-text)]">{{ interactiveStatus }}</span>
        </p>
        <div class="flex items-center gap-3">
          <UChatPromptSubmit
            :status="interactiveStatus"
            icon="i-material-symbols-send-outline"
            streaming-icon="i-material-symbols-stop-circle-outline"
            submitted-icon="i-material-symbols-hourglass-outline"
            error-icon="i-material-symbols-refresh"
            @stop="cycleStatus"
            @reload="cycleStatus"
          />
          <UButton
            variant="ghost"
            color="neutral"
            size="sm"
            icon="i-material-symbols-swap-horiz"
            @click="cycleStatus"
          >
            Cycle status
          </UButton>
        </div>
        <p class="text-xs text-[var(--ui-text-muted)]">
          Simulates: dispatch agent job → submitted → streaming → error → ready
        </p>
      </div>
    </GallerySection>

    <GallerySection title="Disabled">
      <UChatPromptSubmit status="ready" :disabled="true" />
    </GallerySection>
  </div>
</template>
