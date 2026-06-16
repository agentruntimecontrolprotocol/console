<script setup lang="ts">
const sides = ['right', 'left', 'top', 'bottom'] as const
type Side = typeof sides[number]

const openBasic = ref(false)
const openSide = ref(false)
const activeSide = ref<Side>('right')
const openInset = ref(false)
const openSession = ref(false)

function openFrom(side: Side) {
  activeSide.value = side
  openSide.value = true
}

const sessionEvents = [
  { id: 'evt-001', type: 'job.accepted', agent: 'planner-v2', ts: '14:02:11' },
  { id: 'evt-002', type: 'runtime.lease', agent: 'executor-a1', ts: '14:02:13' },
  { id: 'evt-003', type: 'trace.span', agent: 'executor-a1', ts: '14:02:15' },
  { id: 'evt-004', type: 'session.checkpoint', agent: 'planner-v2', ts: '14:02:18' },
  { id: 'evt-005', type: 'job.completed', agent: 'planner-v2', ts: '14:02:21' },
]
</script>

<template>
  <div class="flex flex-col gap-8">
    <!-- Basic open/close -->
    <GallerySection title="Basic">
      <UButton icon="i-material-symbols-panel-open-outline" @click="openBasic = true">
        Open slideover
      </UButton>

      <USlideover v-model:open="openBasic" title="Job details" description="Runtime metadata for job arcp-7f3a.">
        <template #body>
          <div class="flex flex-col gap-3 text-sm">
            <div class="flex justify-between">
              <span class="text-muted">Job ID</span>
              <span class="font-mono text-highlighted">arcp-7f3a</span>
            </div>
            <div class="flex justify-between">
              <span class="text-muted">Status</span>
              <UBadge color="success" variant="soft">running</UBadge>
            </div>
            <div class="flex justify-between">
              <span class="text-muted">Agent</span>
              <span class="text-highlighted">planner-v2</span>
            </div>
            <div class="flex justify-between">
              <span class="text-muted">Lease expires</span>
              <span class="text-highlighted">in 42 s</span>
            </div>
          </div>
        </template>
        <template #footer="{ close }">
          <UButton color="error" variant="soft" icon="i-material-symbols-stop-circle-outline" @click="close">Cancel job</UButton>
          <UButton variant="ghost" color="neutral" @click="close">Close</UButton>
        </template>
      </USlideover>
    </GallerySection>

    <!-- Sides -->
    <GallerySection title="Sides">
      <UButton v-for="side in sides" :key="side" variant="outline" color="neutral" class="capitalize" @click="openFrom(side)">
        {{ side }}
      </UButton>

      <USlideover v-model:open="openSide" :side="activeSide" title="Agent runtime" description="Opened from the {{ activeSide }} side.">
        <template #body>
          <p class="text-sm text-muted">
            Slideover entering from the <strong class="text-highlighted capitalize">{{ activeSide }}</strong> edge.
            Runtime session arcp-session-4c91 is active.
          </p>
        </template>
      </USlideover>
    </GallerySection>

    <!-- Inset variant -->
    <GallerySection title="Inset">
      <UButton icon="i-material-symbols-featured-play-list-outline" variant="soft" color="secondary" @click="openInset = true">
        Open inset
      </UButton>

      <USlideover v-model:open="openInset" :inset="true" title="Trace inspector" description="Span details for the current runtime trace.">
        <template #body>
          <div class="flex flex-col gap-2 text-sm">
            <UAlert color="info" variant="soft" icon="i-material-symbols-account-tree-outline" title="Trace span: arcp-span-001" description="Executor executed tool call in 38 ms." />
            <UAlert color="neutral" variant="subtle" icon="i-material-symbols-timeline-outline" title="Trace span: arcp-span-002" description="Checkpoint persisted to state store." />
          </div>
        </template>
      </USlideover>
    </GallerySection>

    <!-- Realistic: session event log -->
    <GallerySection title="Realistic — session event log">
      <UButton icon="i-material-symbols-history-outline" color="primary" @click="openSession = true">
        View session events
      </UButton>

      <USlideover
        v-model:open="openSession"
        title="Session events"
        description="Live event stream for session arcp-session-4c91."
        side="right"
      >
        <template #body>
          <ul class="flex flex-col divide-y divide-default">
            <li
              v-for="evt in sessionEvents"
              :key="evt.id"
              class="flex items-start gap-3 py-3"
            >
              <UIcon name="i-material-symbols-bolt-outline" class="mt-0.5 text-primary shrink-0" />
              <div class="flex-1 min-w-0">
                <p class="text-sm font-medium text-highlighted truncate">{{ evt.type }}</p>
                <p class="text-xs text-muted">{{ evt.agent }}</p>
              </div>
              <span class="text-xs text-muted font-mono shrink-0">{{ evt.ts }}</span>
            </li>
          </ul>
        </template>
        <template #footer="{ close }">
          <UButton icon="i-material-symbols-refresh-outline" variant="soft" color="primary">Refresh</UButton>
          <UButton variant="ghost" color="neutral" @click="close">Dismiss</UButton>
        </template>
      </USlideover>
    </GallerySection>

    <!-- Non-dismissible -->
    <GallerySection title="Non-dismissible">
      <USlideover :dismissible="false" title="Confirm lease renewal" description="Clicking outside will not close this panel.">
        <template #default="{ open: isOpen }">
          <UButton
            icon="i-material-symbols-lock-outline"
            color="warning"
            variant="soft"
          >
            Open (non-dismissible)
          </UButton>
        </template>
        <template #body="{ close }">
          <p class="text-sm text-muted">
            This slideover requires an explicit action. The lease for job
            <strong class="font-mono text-highlighted">arcp-7f3a</strong> will be renewed for 5 minutes.
          </p>
        </template>
        <template #footer="{ close }">
          <UButton color="primary" icon="i-material-symbols-autorenew-outline" @click="close">Renew lease</UButton>
          <UButton color="error" variant="ghost" @click="close">Cancel</UButton>
        </template>
      </USlideover>
    </GallerySection>
  </div>
</template>
