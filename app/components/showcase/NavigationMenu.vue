<script setup lang="ts">
const colors = ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'] as const
const variants = ['pill', 'link'] as const

const horizontalItems = [
  {
    label: 'Jobs',
    icon: 'i-material-symbols-work-outline',
    children: [
      { label: 'Active Jobs', description: 'View all running agent jobs.', icon: 'i-material-symbols-play-circle-outline' },
      { label: 'Scheduled', description: 'Inspect upcoming scheduled runs.', icon: 'i-material-symbols-schedule-outline' },
      { label: 'Completed', description: 'Browse historical job records.', icon: 'i-material-symbols-check-circle-outline' },
    ],
  },
  {
    label: 'Agents',
    icon: 'i-material-symbols-smart-toy-outline',
    children: [
      { label: 'Registry', description: 'Registered agent definitions.', icon: 'i-material-symbols-inventory-2-outline' },
      { label: 'Runtimes', description: 'Connected runtime environments.', icon: 'i-material-symbols-terminal-outline' },
      { label: 'Leases', description: 'Active execution leases.', icon: 'i-material-symbols-key-outline' },
    ],
  },
  {
    label: 'Traces',
    icon: 'i-material-symbols-analytics-outline',
  },
  {
    label: 'Sessions',
    icon: 'i-material-symbols-hub-outline',
    badge: 3,
  },
]

const verticalItems = [
  {
    label: 'Overview',
    icon: 'i-material-symbols-dashboard-outline',
  },
  {
    label: 'Jobs',
    icon: 'i-material-symbols-work-outline',
    defaultOpen: true,
    children: [
      { label: 'Active', icon: 'i-material-symbols-play-circle-outline' },
      { label: 'Queued', icon: 'i-material-symbols-hourglass-outline', badge: 4 },
      { label: 'Failed', icon: 'i-material-symbols-error-outline', badge: { label: 1, color: 'error' } },
    ],
  },
  {
    label: 'Agents',
    icon: 'i-material-symbols-smart-toy-outline',
    children: [
      { label: 'Registry', icon: 'i-material-symbols-inventory-2-outline' },
      { label: 'Runtimes', icon: 'i-material-symbols-terminal-outline' },
    ],
  },
  {
    label: 'Events',
    icon: 'i-material-symbols-notifications-outline',
    badge: { label: 'New', color: 'info', variant: 'soft' },
  },
  {
    label: 'Settings',
    icon: 'i-material-symbols-settings-outline',
  },
]

const colorItems = (color: string) => [
  { label: 'Jobs', icon: 'i-material-symbols-work-outline' },
  { label: 'Agents', icon: 'i-material-symbols-smart-toy-outline' },
  { label: 'Traces', icon: 'i-material-symbols-analytics-outline' },
]
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Horizontal (with dropdowns)">
      <UNavigationMenu :items="horizontalItems" orientation="horizontal" />
    </GallerySection>

    <GallerySection title="Vertical">
      <div class="w-56 rounded-lg border border-(--ui-border) p-2">
        <UNavigationMenu :items="verticalItems" orientation="vertical" />
      </div>
    </GallerySection>

    <GallerySection title="Variants">
      <div class="flex flex-col gap-4">
        <div v-for="v in variants" :key="v" class="flex flex-col gap-1">
          <p class="text-xs text-(--ui-text-muted) capitalize">{{ v }}</p>
          <UNavigationMenu
            :items="[
              { label: 'Jobs', icon: 'i-material-symbols-work-outline' },
              { label: 'Agents', icon: 'i-material-symbols-smart-toy-outline' },
              { label: 'Traces', icon: 'i-material-symbols-analytics-outline' },
            ]"
            :variant="v"
            orientation="horizontal"
          />
        </div>
      </div>
    </GallerySection>

    <GallerySection title="Colors">
      <div class="flex flex-col gap-4">
        <div v-for="c in colors" :key="c" class="flex flex-col gap-1">
          <p class="text-xs text-(--ui-text-muted) capitalize">{{ c }}</p>
          <UNavigationMenu
            :items="colorItems(c)"
            :color="c"
            orientation="horizontal"
            highlight
            :highlight-color="c"
            :default-value="'item-0'"
          />
        </div>
      </div>
    </GallerySection>

    <GallerySection title="With highlight">
      <UNavigationMenu
        :items="[
          { label: 'Overview', icon: 'i-material-symbols-dashboard-outline', value: 'overview' },
          { label: 'Jobs', icon: 'i-material-symbols-work-outline', value: 'jobs' },
          { label: 'Sessions', icon: 'i-material-symbols-hub-outline', value: 'sessions' },
          { label: 'Traces', icon: 'i-material-symbols-analytics-outline', value: 'traces' },
        ]"
        orientation="horizontal"
        highlight
        default-value="jobs"
      />
    </GallerySection>

    <GallerySection title="Collapsed vertical (icons only)">
      <div class="w-14 rounded-lg border border-(--ui-border) p-2">
        <UNavigationMenu
          :items="verticalItems"
          orientation="vertical"
          collapsed
          tooltip
        />
      </div>
    </GallerySection>

    <GallerySection title="With badges">
      <UNavigationMenu
        :items="[
          { label: 'Active Jobs', icon: 'i-material-symbols-play-circle-outline', badge: 12 },
          { label: 'Queued', icon: 'i-material-symbols-hourglass-outline', badge: 4 },
          { label: 'Alerts', icon: 'i-material-symbols-notifications-outline', badge: { label: 'New', color: 'error', variant: 'soft' } },
          { label: 'Settings', icon: 'i-material-symbols-settings-outline' },
        ]"
        orientation="horizontal"
      />
    </GallerySection>
  </div>
</template>
