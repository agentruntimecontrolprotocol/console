<script setup lang="ts">
const colors = ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'] as const
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const

const jobEvents = [
  {
    date: '14:02:11',
    title: 'Job submitted',
    description: 'Agent dispatched task to runtime scheduler.',
    icon: 'i-material-symbols-send-outline',
  },
  {
    date: '14:02:13',
    title: 'Lease acquired',
    description: 'Worker claimed a 60-second execution lease.',
    icon: 'i-material-symbols-lock-outline',
  },
  {
    date: '14:02:45',
    title: 'Trace emitted',
    description: 'Span recorded: tool_call → fetch_context.',
    icon: 'i-material-symbols-alt-route',
  },
  {
    date: '14:03:01',
    title: 'Session closed',
    description: 'Runtime released all resources and persisted state.',
    icon: 'i-material-symbols-check-circle-outline',
  },
]

const agentLifecycle = [
  {
    value: 'init',
    date: '09:00:00',
    title: 'Agent initialised',
    description: 'Configuration loaded; capability map registered.',
    icon: 'i-material-symbols-settings-outline',
  },
  {
    value: 'active',
    date: '09:00:02',
    title: 'Runtime active',
    description: 'Heartbeat loop started; ready to accept sessions.',
    icon: 'i-material-symbols-bolt',
  },
  {
    value: 'draining',
    date: '09:14:55',
    title: 'Drain requested',
    description: 'Graceful shutdown signal received from orchestrator.',
    icon: 'i-material-symbols-warning-outline',
  },
  {
    value: 'stopped',
    date: '09:15:00',
    title: 'Agent stopped',
    description: 'All leases expired; process exited cleanly.',
    icon: 'i-material-symbols-stop-circle-outline',
  },
]

const colorItems = (color: string) => [
  {
    title: 'Event received',
    description: 'Inbound message queued.',
    icon: 'i-material-symbols-inbox-outline',
    color,
  },
  {
    title: 'Processing',
    description: 'Handler invoked.',
    icon: 'i-material-symbols-autorenew',
    color,
  },
  {
    title: 'Acknowledged',
    description: 'Response dispatched.',
    icon: 'i-material-symbols-check-circle-outline',
    color,
  },
]
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Default (vertical)">
      <UTimeline :items="jobEvents" />
    </GallerySection>

    <GallerySection title="Horizontal orientation">
      <UTimeline :items="jobEvents" orientation="horizontal" class="w-full" />
    </GallerySection>

    <GallerySection title="Colors">
      <div class="flex flex-col gap-6 w-full">
        <div v-for="c in colors" :key="c" class="flex items-center gap-4">
          <span class="w-20 text-sm text-right text-[var(--ui-text-muted)] capitalize shrink-0">{{ c }}</span>
          <UTimeline :items="colorItems(c)" :color="c" orientation="horizontal" class="flex-1" />
        </div>
      </div>
    </GallerySection>

    <GallerySection title="Sizes">
      <div class="flex flex-col gap-6">
        <div v-for="s in sizes" :key="s" class="flex items-start gap-4">
          <span class="w-8 text-sm text-[var(--ui-text-muted)] shrink-0 mt-1">{{ s }}</span>
          <UTimeline
            :items="[
              { title: 'Lease acquired', description: 'Worker locked the task.', icon: 'i-material-symbols-lock-outline' },
              { title: 'Trace emitted', description: 'Span recorded.', icon: 'i-material-symbols-alt-route' },
              { title: 'Job complete', description: 'Runtime released.', icon: 'i-material-symbols-check-circle-outline' },
            ]"
            :size="s"
          />
        </div>
      </div>
    </GallerySection>

    <GallerySection title="Reverse order">
      <UTimeline :items="jobEvents" reverse />
    </GallerySection>

    <GallerySection title="Agent lifecycle (realistic)">
      <UTimeline :items="agentLifecycle" color="primary" />
    </GallerySection>
  </div>
</template>
