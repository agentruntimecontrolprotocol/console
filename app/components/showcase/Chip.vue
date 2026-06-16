<script setup lang="ts">
const colors = ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'] as const
const sizes = ['3xs', '2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'] as const
const positions = ['top-right', 'bottom-right', 'top-left', 'bottom-left'] as const

const agents = [
  { name: 'executor-01', status: 'success', label: 'Running' },
  { name: 'planner-02', status: 'warning', label: 'Idle' },
  { name: 'monitor-03', status: 'error', label: 'Faulted' },
  { name: 'router-04', status: 'info', label: 'Pending' },
]
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Colors">
      <div class="flex flex-wrap gap-6 items-center">
        <UChip
          v-for="c in colors"
          :key="c"
          :color="c"
          size="xl"
        >
          <UButton :color="c" variant="soft" class="capitalize">{{ c }}</UButton>
        </UChip>
      </div>
    </GallerySection>

    <GallerySection title="Sizes">
      <div class="flex flex-wrap gap-6 items-center">
        <UChip
          v-for="s in sizes"
          :key="s"
          :size="s"
          color="primary"
        >
          <UButton color="neutral" variant="outline" size="sm">{{ s }}</UButton>
        </UChip>
      </div>
    </GallerySection>

    <GallerySection title="Positions">
      <div class="flex flex-wrap gap-8 items-center">
        <div v-for="p in positions" :key="p" class="flex flex-col items-center gap-2">
          <UChip :position="p" color="error" size="lg">
            <UButton color="neutral" variant="soft" size="sm" icon="i-material-symbols-smart-toy-outline" />
          </UChip>
          <span class="text-xs text-muted">{{ p }}</span>
        </div>
      </div>
    </GallerySection>

    <GallerySection title="With text (badge count)">
      <div class="flex flex-wrap gap-6 items-center">
        <UChip color="error" text="3" size="2xl">
          <UButton color="neutral" variant="outline" icon="i-material-symbols-notifications-outline">
            Events
          </UButton>
        </UChip>

        <UChip color="warning" text="12" size="2xl">
          <UButton color="neutral" variant="outline" icon="i-material-symbols-work-history-outline">
            Jobs
          </UButton>
        </UChip>

        <UChip color="primary" text="99+" size="2xl">
          <UButton color="neutral" variant="outline" icon="i-material-symbols-layers-outline">
            Traces
          </UButton>
        </UChip>
      </div>
    </GallerySection>

    <GallerySection title="Inset (rounded elements)">
      <div class="flex flex-wrap gap-6 items-center">
        <UChip color="success" inset size="lg">
          <UAvatar
            icon="i-material-symbols-smart-toy-outline"
            color="neutral"
            variant="soft"
            size="lg"
          />
        </UChip>

        <UChip color="error" inset size="lg">
          <UAvatar
            icon="i-material-symbols-cloud-outline"
            color="neutral"
            variant="soft"
            size="lg"
          />
        </UChip>

        <UChip color="warning" inset size="lg">
          <UAvatar
            icon="i-material-symbols-memory-outline"
            color="neutral"
            variant="soft"
            size="lg"
          />
        </UChip>
      </div>
    </GallerySection>

    <GallerySection title="Standalone">
      <div class="flex flex-wrap gap-4 items-center">
        <UChip standalone color="success" size="md" />
        <UChip standalone color="warning" size="md" />
        <UChip standalone color="error" size="md" />
        <UChip standalone color="info" size="md" />
        <UChip standalone color="neutral" size="md" />
      </div>
    </GallerySection>

    <GallerySection title="Agent status list">
      <div class="flex flex-col gap-3 w-full max-w-sm">
        <div
          v-for="agent in agents"
          :key="agent.name"
          class="flex items-center justify-between rounded-lg border border-default px-4 py-3"
        >
          <div class="flex items-center gap-3">
            <UChip :color="agent.status as any" standalone size="lg" />
            <span class="text-sm font-mono text-highlighted">{{ agent.name }}</span>
          </div>
          <UBadge :color="agent.status as any" variant="soft" size="sm">{{ agent.label }}</UBadge>
        </div>
      </div>
    </GallerySection>
  </div>
</template>
