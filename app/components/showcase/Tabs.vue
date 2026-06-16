<script setup lang="ts">
const colors = ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'] as const
const variants = ['pill', 'link', 'card'] as const
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const

const overviewItems = [
  {
    value: 'jobs',
    label: 'Jobs',
    icon: 'i-material-symbols-work-outline',
    content: 'Active runtime jobs dispatched to agents across all sessions.',
  },
  {
    value: 'agents',
    label: 'Agents',
    icon: 'i-material-symbols-smart-toy-outline',
    content: 'Registered agent definitions available for job assignment.',
  },
  {
    value: 'sessions',
    label: 'Sessions',
    icon: 'i-material-symbols-meeting-room-outline',
    content: 'Open sessions holding leases between clients and runtimes.',
  },
  {
    value: 'traces',
    label: 'Traces',
    icon: 'i-material-symbols-timeline',
    content: 'Distributed trace spans captured during job execution.',
  },
]

const badgeItems = [
  {
    value: 'pending',
    label: 'Pending',
    icon: 'i-material-symbols-hourglass-outline',
    badge: 4,
    content: 'Jobs queued and awaiting agent assignment.',
  },
  {
    value: 'running',
    label: 'Running',
    icon: 'i-material-symbols-play-circle-outline',
    badge: 12,
    content: 'Jobs actively executing on a leased agent runtime.',
  },
  {
    value: 'done',
    label: 'Done',
    icon: 'i-material-symbols-check-circle-outline',
    badge: 98,
    content: 'Jobs that have completed and released their lease.',
  },
]

const verticalItems = [
  { value: 'events', label: 'Events', icon: 'i-material-symbols-notifications-outline', content: 'Runtime events emitted during session lifecycle.' },
  { value: 'leases', label: 'Leases', icon: 'i-material-symbols-key-outline', content: 'Active leases held by connected agent runtimes.' },
  { value: 'config', label: 'Config', icon: 'i-material-symbols-settings-outline', content: 'Runtime configuration applied at session start.' },
]

const disabledItems = [
  { value: 'overview', label: 'Overview', content: 'General runtime health and throughput metrics.' },
  { value: 'logs', label: 'Logs', content: 'Structured logs emitted by the agent runtime.' },
  { value: 'audit', label: 'Audit', disabled: true, content: 'Audit trail (requires elevated permissions).' },
]
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Variants">
      <div class="flex w-full flex-col gap-6">
        <UTabs
          v-for="v in variants"
          :key="v"
          :variant="v"
          :items="overviewItems"
          :default-value="overviewItems[0].value"
        />
      </div>
    </GallerySection>

    <GallerySection title="Colors">
      <div class="flex w-full flex-col gap-4">
        <UTabs
          v-for="c in colors"
          :key="c"
          :color="c"
          variant="pill"
          :items="[
            { value: 'a', label: 'Jobs' },
            { value: 'b', label: 'Agents' },
            { value: 'c', label: 'Sessions' },
          ]"
          default-value="a"
          :content="false"
        />
      </div>
    </GallerySection>

    <GallerySection title="Sizes">
      <div class="flex w-full flex-col gap-4">
        <UTabs
          v-for="s in sizes"
          :key="s"
          :size="s"
          variant="pill"
          :items="[
            { value: 'a', label: 'Jobs' },
            { value: 'b', label: 'Agents' },
            { value: 'c', label: 'Sessions' },
          ]"
          default-value="a"
          :content="false"
        />
      </div>
    </GallerySection>

    <GallerySection title="With icons and badges">
      <UTabs
        color="primary"
        variant="pill"
        :items="badgeItems"
        :default-value="badgeItems[0].value"
        class="w-full"
      />
    </GallerySection>

    <GallerySection title="Vertical orientation">
      <UTabs
        orientation="vertical"
        variant="pill"
        color="primary"
        :items="verticalItems"
        :default-value="verticalItems[0].value"
        class="w-full"
      />
    </GallerySection>

    <GallerySection title="Disabled item">
      <UTabs
        variant="pill"
        :items="disabledItems"
        :default-value="disabledItems[0].value"
        class="w-full"
      />
    </GallerySection>

    <GallerySection title="Realistic — Agent Runtime Dashboard">
      <UTabs
        variant="card"
        color="primary"
        size="md"
        :items="overviewItems"
        :default-value="overviewItems[0].value"
        class="w-full"
      />
    </GallerySection>
  </div>
</template>
