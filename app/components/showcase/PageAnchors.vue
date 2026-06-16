<script setup lang="ts">
const overviewLinks = [
  { label: 'Overview', icon: 'i-material-symbols-dashboard-outline', to: '#overview' },
  { label: 'Agents', icon: 'i-material-symbols-smart-toy-outline', to: '#agents' },
  { label: 'Sessions', icon: 'i-material-symbols-terminal-outline', to: '#sessions' },
  { label: 'Events', icon: 'i-material-symbols-notifications-outline', to: '#events' },
  { label: 'Traces', icon: 'i-material-symbols-route-outline', to: '#traces' },
]

const jobLinks = [
  { label: 'Job Summary', to: '#job-summary' },
  { label: 'Runtime Config', to: '#runtime-config' },
  { label: 'Lease Info', to: '#lease-info' },
  { label: 'Output Logs', to: '#output-logs' },
  { label: 'Error Report', to: '#error-report' },
]

const externalLinks = [
  { label: 'ARCP Spec', icon: 'i-material-symbols-description-outline', to: 'https://agentruntimecontrolprotocol.io/spec', target: '_blank' },
  { label: 'SDK Reference', icon: 'i-material-symbols-library-books-outline', to: 'https://agentruntimecontrolprotocol.io/sdk', target: '_blank' },
  { label: 'Changelog', icon: 'i-material-symbols-history-outline', to: 'https://agentruntimecontrolprotocol.io/changelog', target: '_blank' },
]
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Basic (with icons)">
      <div class="w-56 rounded-lg border border-(--ui-border) p-3">
        <UPageAnchors :links="overviewLinks" />
      </div>
    </GallerySection>

    <GallerySection title="Without icons">
      <div class="w-48 rounded-lg border border-(--ui-border) p-3">
        <UPageAnchors :links="jobLinks" />
      </div>
    </GallerySection>

    <GallerySection title="With external links">
      <div class="w-56 rounded-lg border border-(--ui-border) p-3">
        <UPageAnchors :links="externalLinks" />
      </div>
    </GallerySection>

    <GallerySection title="Realistic usage — Job detail sidebar">
      <div class="flex gap-8">
        <div class="w-52 rounded-xl border border-(--ui-border) bg-(--ui-bg-elevated) p-4">
          <p class="mb-3 text-xs font-semibold uppercase tracking-wider text-(--ui-text-muted)">On this page</p>
          <UPageAnchors
            :links="[
              { label: 'Job Overview', icon: 'i-material-symbols-info-outline', to: '#job-overview' },
              { label: 'Agent Assignment', icon: 'i-material-symbols-smart-toy-outline', to: '#agent-assignment' },
              { label: 'Lease & Timeouts', icon: 'i-material-symbols-timer-outline', to: '#lease-timeouts' },
              { label: 'Runtime Events', icon: 'i-material-symbols-bolt-outline', to: '#runtime-events' },
              { label: 'Trace Spans', icon: 'i-material-symbols-account-tree-outline', to: '#trace-spans' },
              { label: 'Output Artifacts', icon: 'i-material-symbols-folder-outline', to: '#output-artifacts' },
            ]"
          />
        </div>
        <div class="flex-1 space-y-4">
          <div v-for="section in ['Job Overview', 'Agent Assignment', 'Lease & Timeouts']" :key="section" class="rounded-lg border border-(--ui-border) p-4">
            <p class="text-sm font-medium text-(--ui-text)">{{ section }}</p>
            <p class="mt-1 text-xs text-(--ui-text-muted)">Section content for agent runtime job detail.</p>
          </div>
        </div>
      </div>
    </GallerySection>
  </div>
</template>
