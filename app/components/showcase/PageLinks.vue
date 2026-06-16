<script setup lang="ts">
const coreLinks = [
  { label: 'Overview', icon: 'i-material-symbols-dashboard-outline', to: '#' },
  { label: 'Jobs', icon: 'i-material-symbols-work-outline', to: '#' },
  { label: 'Agents', icon: 'i-material-symbols-smart-toy-outline', to: '#' },
  { label: 'Sessions', icon: 'i-material-symbols-terminal-outline', to: '#' },
  { label: 'Runtimes', icon: 'i-material-symbols-memory-outline', to: '#' },
]

const observabilityLinks = [
  { label: 'Traces', icon: 'i-material-symbols-account-tree-outline', to: '#' },
  { label: 'Events', icon: 'i-material-symbols-event-note-outline', to: '#' },
  { label: 'Logs', icon: 'i-material-symbols-list-alt-outline', to: '#' },
]

const externalLinks = [
  { label: 'ARCP Specification', icon: 'i-material-symbols-description-outline', to: 'https://agentruntimecontrolprotocol.io', target: '_blank' },
  { label: 'SDK Reference', icon: 'i-material-symbols-book-2-outline', to: 'https://agentruntimecontrolprotocol.io/docs', target: '_blank' },
  { label: 'GitHub', icon: 'i-material-symbols-code-outline', to: 'https://github.com/agentruntimecontrolprotocol', target: '_blank' },
]

const minimalLinks = [
  { label: 'Lease Policy', to: '#' },
  { label: 'Rate Limits', to: '#' },
  { label: 'Quotas', to: '#' },
]
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="With title and icons">
      <div class="w-56">
        <UPageLinks title="Control Plane" :links="coreLinks" />
      </div>
    </GallerySection>

    <GallerySection title="Observability section">
      <div class="w-56">
        <UPageLinks title="Observability" :links="observabilityLinks" />
      </div>
    </GallerySection>

    <GallerySection title="External links">
      <div class="w-56">
        <UPageLinks title="Resources" :links="externalLinks" />
      </div>
    </GallerySection>

    <GallerySection title="Without icons (minimal)">
      <div class="w-56">
        <UPageLinks title="Limits & Policies" :links="minimalLinks" />
      </div>
    </GallerySection>

    <GallerySection title="Without title">
      <div class="w-56">
        <UPageLinks :links="coreLinks" />
      </div>
    </GallerySection>

    <GallerySection title="Realistic sidebar usage">
      <div class="flex gap-10">
        <div class="w-52 flex flex-col gap-6">
          <UPageLinks title="Control Plane" :links="coreLinks" />
          <UPageLinks title="Observability" :links="observabilityLinks" />
          <UPageLinks title="Resources" :links="externalLinks" />
        </div>
      </div>
    </GallerySection>
  </div>
</template>
