<script setup lang="ts">
const agents = [
  { label: 'planner-agent', icon: 'i-material-symbols-account-tree-outline', color: 'primary' },
  { label: 'executor-agent', icon: 'i-material-symbols-play-circle-outline', color: 'success' },
  { label: 'monitor-agent', icon: 'i-material-symbols-monitor-heart-outline', color: 'info' },
  { label: 'router-agent', icon: 'i-material-symbols-route-outline', color: 'secondary' },
  { label: 'validator-agent', icon: 'i-material-symbols-verified-outline', color: 'warning' },
  { label: 'cleanup-agent', icon: 'i-material-symbols-auto-delete-outline', color: 'error' },
] as const

const events = [
  { label: 'job.accepted', color: 'success' },
  { label: 'lease.acquired', color: 'info' },
  { label: 'session.started', color: 'primary' },
  { label: 'trace.emitted', color: 'secondary' },
  { label: 'lease.expired', color: 'warning' },
  { label: 'job.cancelled', color: 'error' },
  { label: 'session.closed', color: 'neutral' },
] as const

const runtimes = [
  'runtime-us-east-1',
  'runtime-eu-west-1',
  'runtime-ap-south-1',
  'runtime-us-west-2',
  'runtime-sa-east-1',
]
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Default (horizontal)">
      <UMarquee :repeat="4" pause-on-hover class="w-full">
        <UBadge
          v-for="agent in agents"
          :key="agent.label"
          :color="agent.color"
          variant="soft"
          :label="agent.label"
          :icon="agent.icon"
          size="md"
          class="mx-2"
        />
      </UMarquee>
    </GallerySection>

    <GallerySection title="Reverse direction">
      <UMarquee :repeat="4" reverse pause-on-hover class="w-full">
        <UBadge
          v-for="e in events"
          :key="e.label"
          :color="e.color"
          variant="outline"
          :label="e.label"
          size="md"
          class="mx-2"
        />
      </UMarquee>
    </GallerySection>

    <GallerySection title="No overlay">
      <UMarquee :repeat="4" :overlay="false" class="w-full">
        <UBadge
          v-for="rt in runtimes"
          :key="rt"
          color="neutral"
          variant="subtle"
          :label="rt"
          icon="i-material-symbols-cloud-outline"
          size="md"
          class="mx-2"
        />
      </UMarquee>
    </GallerySection>

    <GallerySection title="Pause on hover">
      <p class="text-sm text-muted mb-2">Hover the marquee to pause the scroll.</p>
      <UMarquee :repeat="4" pause-on-hover class="w-full">
        <div
          v-for="agent in agents"
          :key="agent.label"
          class="mx-3 flex items-center gap-2 rounded-lg border border-default bg-default px-3 py-2 shadow-sm"
        >
          <UIcon :name="agent.icon" class="text-lg" />
          <span class="text-sm font-medium">{{ agent.label }}</span>
        </div>
      </UMarquee>
    </GallerySection>

    <GallerySection title="Realistic usage — active runtime pool">
      <div class="w-full rounded-xl border border-default bg-elevated p-4 flex flex-col gap-4">
        <div class="flex items-center gap-2">
          <UIcon name="i-material-symbols-developer-board-outline" class="text-primary text-xl" />
          <span class="font-semibold text-highlighted">Active Runtimes</span>
          <UBadge color="success" variant="soft" label="6 online" size="xs" />
        </div>
        <UMarquee :repeat="3" pause-on-hover class="w-full">
          <div
            v-for="agent in agents"
            :key="agent.label"
            class="mx-3 flex items-center gap-2 rounded-lg border border-default bg-default px-4 py-2"
          >
            <UIcon :name="agent.icon" class="text-primary" />
            <div class="flex flex-col">
              <span class="text-xs font-semibold text-highlighted">{{ agent.label }}</span>
              <span class="text-xs text-muted">idle · 0 jobs</span>
            </div>
          </div>
        </UMarquee>
      </div>
    </GallerySection>
  </div>
</template>
