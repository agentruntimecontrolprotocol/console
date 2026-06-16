<script setup lang="ts">
const basicItems = [
  {
    value: 'runtime',
    label: 'What is an ARCP runtime?',
    icon: 'i-material-symbols-memory-outline',
    content: 'An ARCP runtime is the execution environment that manages agent lifecycle, scheduling, and resource allocation. It receives jobs, provisions sessions, and emits trace events throughout execution.',
  },
  {
    value: 'lease',
    label: 'How do leases work?',
    icon: 'i-material-symbols-timer-outline',
    content: 'A lease is a time-bounded claim on a running job. The agent must renew its lease before expiry or the runtime will reclaim resources and mark the job as failed.',
  },
  {
    value: 'trace',
    label: 'What are trace events?',
    icon: 'i-material-symbols-timeline-outline',
    content: 'Trace events record every state transition — job accepted, session opened, tool call dispatched, result emitted — and form an immutable audit log for debugging and replay.',
  },
]

const multipleItems = [
  {
    value: 'session',
    label: 'Session handshake',
    icon: 'i-material-symbols-handshake-outline',
    content: 'On connect, the agent sends a capabilities manifest. The runtime negotiates a compatible protocol version and returns a session token valid for the lease duration.',
  },
  {
    value: 'job',
    label: 'Job scheduling',
    icon: 'i-material-symbols-schedule-outline',
    content: 'Jobs are queued with a priority and deadline. The scheduler picks the highest-priority runnable job whose dependencies have all resolved.',
  },
  {
    value: 'event',
    label: 'Event streaming',
    icon: 'i-material-symbols-stream-outline',
    content: 'The runtime pushes events over a server-sent-events channel. Consumers filter by topic (job.*, session.*, trace.*) and acknowledge delivery.',
  },
]

const disabledItems = [
  {
    value: 'active',
    label: 'Active agents',
    icon: 'i-material-symbols-smart-toy-outline',
    content: 'Lists all agents currently holding a valid lease.',
  },
  {
    value: 'suspended',
    label: 'Suspended agents',
    icon: 'i-material-symbols-pause-circle-outline',
    content: 'Agents whose leases have been paused pending a dependency.',
    disabled: true,
  },
  {
    value: 'terminated',
    label: 'Terminated agents',
    icon: 'i-material-symbols-cancel-outline',
    content: 'Agents whose jobs completed or were forcefully evicted.',
    disabled: true,
  },
]
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Default (single, collapsible)">
      <div class="w-full max-w-xl">
        <UAccordion :items="basicItems" collapsible />
      </div>
    </GallerySection>

    <GallerySection title="Multiple open panels">
      <div class="w-full max-w-xl">
        <UAccordion :items="multipleItems" type="multiple" collapsible />
      </div>
    </GallerySection>

    <GallerySection title="Disabled items">
      <div class="w-full max-w-xl">
        <UAccordion :items="disabledItems" collapsible />
      </div>
    </GallerySection>

    <GallerySection title="Custom trailing icon">
      <div class="w-full max-w-xl">
        <UAccordion
          :items="basicItems"
          collapsible
          trailing-icon="i-material-symbols-add-circle-outline"
        />
      </div>
    </GallerySection>

    <GallerySection title="Custom body slot">
      <div class="w-full max-w-xl">
        <UAccordion :items="basicItems" collapsible>
          <template #body="{ item }">
            <div class="flex items-start gap-3 p-4">
              <UIcon name="i-material-symbols-info-outline" class="text-primary mt-0.5 shrink-0 text-lg" />
              <p class="text-sm text-neutral-600 dark:text-neutral-400">{{ item.content }}</p>
            </div>
          </template>
        </UAccordion>
      </div>
    </GallerySection>

    <GallerySection title="Realistic usage — Agent FAQ">
      <div class="w-full max-w-xl rounded-lg border border-neutral-200 dark:border-neutral-800 p-4">
        <p class="text-xs font-semibold uppercase tracking-widest text-neutral-400 mb-3">Agent Runtime FAQ</p>
        <UAccordion
          :items="[
            { value: 'q1', label: 'Can an agent hold multiple leases?', icon: 'i-material-symbols-question-mark', content: 'Yes — an agent may request a secondary lease on a different job queue. Each lease is tracked independently and must be renewed on its own TTL.' },
            { value: 'q2', label: 'What happens on lease expiry?', icon: 'i-material-symbols-question-mark', content: 'The runtime emits a lease.expired event, halts the job, and releases all allocated resources. The job is re-queued unless max retries have been reached.' },
            { value: 'q3', label: 'How are trace events retained?', icon: 'i-material-symbols-question-mark', content: 'Trace events are written to an append-only log with a configurable retention window (default 7 days). They can be replayed for debugging or used to reconstruct job state.' },
          ]"
          collapsible
          type="multiple"
        />
      </div>
    </GallerySection>
  </div>
</template>
