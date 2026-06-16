<script setup lang="ts">
const sizes = ['16', '20', '24', '32', '48'] as const

const agentIcons = [
  { name: 'i-material-symbols-rocket-launch-outline', label: 'Launch job' },
  { name: 'i-material-symbols-memory-outline', label: 'Runtime' },
  { name: 'i-material-symbols-bolt-outline', label: 'Event' },
  { name: 'i-material-symbols-contract-outline', label: 'Lease' },
  { name: 'i-material-symbols-hub-outline', label: 'Session' },
  { name: 'i-material-symbols-monitoring-outline', label: 'Trace' },
  { name: 'i-material-symbols-deployed-code-outline', label: 'Agent' },
  { name: 'i-material-symbols-terminal-outline', label: 'Job' },
] as const

const statusIcons = [
  { name: 'i-material-symbols-check-circle-outline', label: 'Success', color: 'text-success-500' },
  { name: 'i-material-symbols-error-outline', label: 'Error', color: 'text-error-500' },
  { name: 'i-material-symbols-warning-outline', label: 'Warning', color: 'text-warning-500' },
  { name: 'i-material-symbols-info-outline', label: 'Info', color: 'text-info-500' },
  { name: 'i-material-symbols-pending-outline', label: 'Pending', color: 'text-neutral-400' },
] as const
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Sizes">
      <div class="flex items-end gap-6">
        <div v-for="s in sizes" :key="s" class="flex flex-col items-center gap-2">
          <UIcon name="i-material-symbols-deployed-code-outline" :size="s" />
          <span class="text-xs text-neutral-500">{{ s }}px</span>
        </div>
      </div>
    </GallerySection>

    <GallerySection title="ARCP concepts">
      <div class="flex flex-wrap gap-6">
        <div
          v-for="icon in agentIcons"
          :key="icon.name"
          class="flex flex-col items-center gap-2"
        >
          <UIcon :name="icon.name" size="28" class="text-primary-500" />
          <span class="text-xs text-neutral-500">{{ icon.label }}</span>
        </div>
      </div>
    </GallerySection>

    <GallerySection title="Status indicators">
      <div class="flex flex-wrap gap-6">
        <div
          v-for="icon in statusIcons"
          :key="icon.name"
          class="flex flex-col items-center gap-2"
        >
          <UIcon :name="icon.name" size="28" :class="icon.color" />
          <span class="text-xs text-neutral-500">{{ icon.label }}</span>
        </div>
      </div>
    </GallerySection>

    <GallerySection title="Inline with text">
      <div class="flex flex-col gap-3 text-sm">
        <div class="flex items-center gap-2">
          <UIcon name="i-material-symbols-bolt-outline" size="18" class="text-warning-500" />
          <span>Agent emitted <strong>runtime.event.dispatched</strong> at 14:02:37Z</span>
        </div>
        <div class="flex items-center gap-2">
          <UIcon name="i-material-symbols-check-circle-outline" size="18" class="text-success-500" />
          <span>Job <code class="font-mono">job_9kQz</code> completed in 1.4 s</span>
        </div>
        <div class="flex items-center gap-2">
          <UIcon name="i-material-symbols-contract-outline" size="18" class="text-info-500" />
          <span>Lease renewed — TTL extended by 60 s</span>
        </div>
        <div class="flex items-center gap-2">
          <UIcon name="i-material-symbols-error-outline" size="18" class="text-error-500" />
          <span>Session <code class="font-mono">ses_4mNp</code> terminated unexpectedly</span>
        </div>
      </div>
    </GallerySection>

    <GallerySection title="SVG vs CSS mode">
      <div class="flex items-center gap-8">
        <div class="flex flex-col items-center gap-2">
          <UIcon name="i-material-symbols-monitoring-outline" mode="svg" size="32" class="text-primary-500" />
          <span class="text-xs text-neutral-500">mode: svg</span>
        </div>
        <div class="flex flex-col items-center gap-2">
          <UIcon name="i-material-symbols-monitoring-outline" mode="css" size="32" class="text-primary-500" />
          <span class="text-xs text-neutral-500">mode: css</span>
        </div>
      </div>
    </GallerySection>
  </div>
</template>
