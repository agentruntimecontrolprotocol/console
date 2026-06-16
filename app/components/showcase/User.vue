<script setup lang="ts">
const sizes = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'] as const

const agents = [
  {
    name: 'orchestrator-prime',
    description: 'Session runtime coordinator',
    avatar: { icon: 'i-material-symbols-hub-outline', color: 'primary' as const },
    chip: { color: 'success' as const },
  },
  {
    name: 'trace-collector',
    description: 'Distributed trace aggregator',
    avatar: { icon: 'i-material-symbols-timeline-outline', color: 'info' as const },
    chip: { color: 'success' as const },
  },
  {
    name: 'lease-reaper',
    description: 'Expired lease cleanup daemon',
    avatar: { icon: 'i-material-symbols-timer-off-outline', color: 'warning' as const },
    chip: { color: 'warning' as const },
  },
  {
    name: 'event-dispatcher',
    description: 'Job event fan-out relay',
    avatar: { icon: 'i-material-symbols-bolt-outline', color: 'secondary' as const },
    chip: { color: 'error' as const },
  },
]
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Sizes">
      <div class="flex flex-col gap-4">
        <UUser
          v-for="s in sizes"
          :key="s"
          :size="s"
          name="runtime-agent"
          description="ARCP session worker"
          :avatar="{ icon: 'i-material-symbols-smart-toy-outline', color: 'primary' }"
        />
      </div>
    </GallerySection>

    <GallerySection title="With chip (status indicator)">
      <div class="flex flex-col gap-4">
        <UUser
          v-for="agent in agents"
          :key="agent.name"
          :name="agent.name"
          :description="agent.description"
          :avatar="agent.avatar"
          :chip="agent.chip"
          size="lg"
        />
      </div>
    </GallerySection>

    <GallerySection title="Vertical orientation">
      <div class="flex flex-wrap gap-6">
        <UUser
          orientation="vertical"
          name="job-scheduler"
          description="Cron & burst dispatcher"
          :avatar="{ icon: 'i-material-symbols-schedule-outline', color: 'secondary' }"
          size="xl"
        />
        <UUser
          orientation="vertical"
          name="session-proxy"
          description="Routing & auth gateway"
          :avatar="{ icon: 'i-material-symbols-swap-horiz', color: 'info' }"
          size="xl"
        />
        <UUser
          orientation="vertical"
          name="event-store"
          description="Durable event log"
          :avatar="{ icon: 'i-material-symbols-storage-outline', color: 'success' }"
          size="xl"
        />
      </div>
    </GallerySection>

    <GallerySection title="As a link">
      <UUser
        name="arcp-core"
        description="Agent Runtime Control Protocol core runtime"
        :avatar="{ icon: 'i-material-symbols-rocket-launch-outline', color: 'primary' }"
        to="https://agentruntimecontrolprotocol.io"
        target="_blank"
        size="lg"
      />
    </GallerySection>

    <GallerySection title="Realistic — Active agent roster">
      <div class="flex flex-col gap-3 w-full max-w-sm">
        <UUser
          v-for="agent in agents"
          :key="agent.name"
          :name="agent.name"
          :description="agent.description"
          :avatar="agent.avatar"
          :chip="agent.chip"
          size="md"
        />
      </div>
    </GallerySection>
  </div>
</template>
