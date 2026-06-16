<script setup lang="ts">
const verticalFeatures = [
  {
    icon: 'i-material-symbols-hub-outline',
    title: 'Agent Mesh',
    description: 'Route work across heterogeneous runtimes with zero config service discovery.',
  },
  {
    icon: 'i-material-symbols-timer-outline',
    title: 'Lease Management',
    description: 'Automatic lease renewal and expiry enforcement keep jobs from hanging indefinitely.',
  },
  {
    icon: 'i-material-symbols-stream-outline',
    title: 'Event Streaming',
    description: 'Real-time trace events flow from every runtime to your observability stack.',
  },
]

const horizontalFeatures = [
  {
    icon: 'i-material-symbols-check-circle-outline',
    title: 'Idempotent job submission',
    description: 'Safe to retry — the runtime deduplicates on your client-supplied job ID.',
  },
  {
    icon: 'i-material-symbols-lock-outline',
    title: 'Signed session tokens',
    description: 'Every session carries a short-lived signed token verified at each hop.',
  },
]
</script>

<template>
  <div class="flex flex-col gap-8">

    <GallerySection title="Vertical (default)">
      <div class="w-full border border-dashed border-neutral-200 dark:border-neutral-700 rounded-lg overflow-hidden">
        <UPageSection
          headline="Agent Runtime Control Protocol"
          icon="i-material-symbols-rocket-launch-outline"
          title="Orchestrate agents at any scale"
          description="ARCP gives every runtime a uniform surface for submitting jobs, managing sessions, and streaming traces — no matter the language or cloud."
          :links="[
            { label: 'Get started', color: 'primary', trailingIcon: 'i-material-symbols-arrow-forward' },
            { label: 'Read the spec', color: 'neutral', variant: 'ghost' },
          ]"
          :features="verticalFeatures"
        />
      </div>
    </GallerySection>

    <GallerySection title="Horizontal orientation">
      <div class="w-full border border-dashed border-neutral-200 dark:border-neutral-700 rounded-lg overflow-hidden">
        <UPageSection
          orientation="horizontal"
          headline="Runtime internals"
          title="Built for reliability"
          description="Every layer of the stack is designed with graceful degradation in mind. From lease timeouts to retry budgets, ARCP makes failure a first-class concern."
          :links="[
            { label: 'View architecture', color: 'primary', variant: 'outline', leadingIcon: 'i-material-symbols-schema-outline' },
          ]"
          :features="horizontalFeatures"
        >
          <div class="flex items-center justify-center rounded-xl bg-neutral-100 dark:bg-neutral-800 h-64">
            <UIcon name="i-material-symbols-account-tree-outline" class="size-24 text-primary opacity-60" />
          </div>
        </UPageSection>
      </div>
    </GallerySection>

    <GallerySection title="Horizontal reversed">
      <div class="w-full border border-dashed border-neutral-200 dark:border-neutral-700 rounded-lg overflow-hidden">
        <UPageSection
          orientation="horizontal"
          :reverse="true"
          title="Trace every hop"
          description="Correlated trace IDs propagate from the client call through every agent hop, giving you end-to-end visibility without extra instrumentation."
          :links="[
            { label: 'Explore traces', color: 'info', trailingIcon: 'i-material-symbols-open-in-new' },
          ]"
        >
          <div class="flex items-center justify-center rounded-xl bg-neutral-100 dark:bg-neutral-800 h-64">
            <UIcon name="i-material-symbols-timeline-outline" class="size-24 text-info opacity-60" />
          </div>
        </UPageSection>
      </div>
    </GallerySection>

    <GallerySection title="With icon headline and no features">
      <div class="w-full border border-dashed border-neutral-200 dark:border-neutral-700 rounded-lg overflow-hidden">
        <UPageSection
          icon="i-material-symbols-bolt-outline"
          headline="Zero cold starts"
          title="Sessions stay warm"
          description="ARCP's pre-warming API lets your orchestrator keep agent sessions alive across job boundaries, eliminating cold-start latency for latency-sensitive workloads."
          :links="[
            { label: 'Learn about pre-warming', color: 'warning', variant: 'soft', leadingIcon: 'i-material-symbols-thermostat-outline' },
          ]"
        />
      </div>
    </GallerySection>

  </div>
</template>
