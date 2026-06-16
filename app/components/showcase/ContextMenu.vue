<script setup lang="ts">
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const

const basicItems = [
  { label: 'View trace', icon: 'i-material-symbols-timeline-outline' },
  { label: 'Copy session ID', icon: 'i-material-symbols-content-copy-outline' },
  { type: 'separator' as const },
  { label: 'Pause agent', icon: 'i-material-symbols-pause-circle-outline', color: 'warning' as const },
  { label: 'Terminate job', icon: 'i-material-symbols-stop-circle-outline', color: 'error' as const },
]

const withKbdsItems = [
  { label: 'Inspect runtime', icon: 'i-material-symbols-search', kbds: ['meta', 'I'] },
  { label: 'Copy event ID', icon: 'i-material-symbols-content-copy-outline', kbds: ['meta', 'C'] },
  { label: 'Reload session', icon: 'i-material-symbols-refresh', kbds: ['meta', 'R'] },
  { type: 'separator' as const },
  { label: 'Revoke lease', icon: 'i-material-symbols-key-off-outline', kbds: ['meta', 'shift', 'X'], color: 'error' as const },
]

const withSubMenuItems = [
  {
    label: 'Agent actions',
    icon: 'i-material-symbols-smart-toy-outline',
    children: [
      { label: 'Send heartbeat', icon: 'i-material-symbols-favorite-outline' },
      { label: 'Drain queue', icon: 'i-material-symbols-playlist-remove' },
      { label: 'Reset backoff', icon: 'i-material-symbols-restart-alt' },
    ],
  },
  {
    label: 'Runtime tools',
    icon: 'i-material-symbols-build-outline',
    children: [
      { label: 'View logs', icon: 'i-material-symbols-receipt-long-outline' },
      { label: 'Attach debugger', icon: 'i-material-symbols-bug-report-outline' },
    ],
  },
  { type: 'separator' as const },
  { label: 'Delete job', icon: 'i-material-symbols-delete-outline', color: 'error' as const },
]

const checkboxItems = ref([
  { type: 'label' as const, label: 'Visibility' },
  { type: 'checkbox' as const, label: 'Show traces', icon: 'i-material-symbols-timeline-outline', checked: true },
  { type: 'checkbox' as const, label: 'Show events', icon: 'i-material-symbols-event-outline', checked: true },
  { type: 'checkbox' as const, label: 'Show leases', icon: 'i-material-symbols-key-outline', checked: false },
  { type: 'separator' as const },
  { type: 'label' as const, label: 'Columns' },
  { type: 'checkbox' as const, label: 'Agent ID', checked: true },
  { type: 'checkbox' as const, label: 'Runtime version', checked: false },
  { type: 'checkbox' as const, label: 'Session duration', checked: true },
])

const sizeItems = [
  { label: 'View details', icon: 'i-material-symbols-info-outline' },
  { label: 'Duplicate job', icon: 'i-material-symbols-content-copy-outline' },
  { type: 'separator' as const },
  { label: 'Archive', icon: 'i-material-symbols-archive-outline' },
]
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Basic">
      <p class="text-sm text-muted w-full">Right-click the area below to open the context menu.</p>
      <UContextMenu :items="basicItems">
        <div class="flex h-24 w-full max-w-sm items-center justify-center rounded-lg border border-dashed border-(--ui-border) bg-(--ui-bg-elevated) text-sm text-(--ui-text-muted) select-none cursor-context-menu">
          Right-click here — job-runner-7f4a
        </div>
      </UContextMenu>
    </GallerySection>

    <GallerySection title="With keyboard shortcuts">
      <UContextMenu :items="withKbdsItems">
        <div class="flex h-24 w-full max-w-sm items-center justify-center rounded-lg border border-dashed border-(--ui-border) bg-(--ui-bg-elevated) text-sm text-(--ui-text-muted) select-none cursor-context-menu">
          Right-click — session event row
        </div>
      </UContextMenu>
    </GallerySection>

    <GallerySection title="With sub-menus">
      <UContextMenu :items="withSubMenuItems">
        <div class="flex h-24 w-full max-w-sm items-center justify-center rounded-lg border border-dashed border-(--ui-border) bg-(--ui-bg-elevated) text-sm text-(--ui-text-muted) select-none cursor-context-menu">
          Right-click — agent node
        </div>
      </UContextMenu>
    </GallerySection>

    <GallerySection title="Checkbox items">
      <UContextMenu :items="checkboxItems">
        <div class="flex h-24 w-full max-w-sm items-center justify-center rounded-lg border border-dashed border-(--ui-border) bg-(--ui-bg-elevated) text-sm text-(--ui-text-muted) select-none cursor-context-menu">
          Right-click — column header
        </div>
      </UContextMenu>
    </GallerySection>

    <GallerySection title="Sizes">
      <div class="flex flex-wrap gap-6">
        <div v-for="s in sizes" :key="s" class="flex flex-col items-center gap-2">
          <UContextMenu :items="sizeItems" :size="s">
            <div class="flex h-16 w-32 items-center justify-center rounded-lg border border-dashed border-(--ui-border) bg-(--ui-bg-elevated) text-xs text-(--ui-text-muted) select-none cursor-context-menu">
              size: {{ s }}
            </div>
          </UContextMenu>
        </div>
      </div>
    </GallerySection>
  </div>
</template>
