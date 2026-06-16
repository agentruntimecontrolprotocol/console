<script setup lang="ts">
const versions = [
  {
    title: 'ARCP Runtime v2.4.0',
    description: 'Introduces distributed lease coordination, faster agent handoff, and per-session trace flushing with configurable TTLs.',
    date: '2026-06-10',
    badge: { label: 'Latest', color: 'primary', variant: 'solid' },
    authors: [
      { name: 'Maren Holt', description: 'Runtime Core', avatar: { src: 'https://i.pravatar.cc/40?u=maren' } },
      { name: 'Dev Patel', description: 'Agent Scheduler', avatar: { src: 'https://i.pravatar.cc/40?u=dev' } },
    ],
  },
  {
    title: 'ARCP Runtime v2.3.0',
    description: 'Agent-to-agent delegation now propagates session context automatically. Lease renewal backoff is fully configurable.',
    date: '2026-05-22',
    badge: { label: 'Stable', color: 'success', variant: 'soft' },
    authors: [
      { name: 'Søren Kjær', description: 'Protocol Design', avatar: { src: 'https://i.pravatar.cc/40?u=soren' } },
    ],
  },
  {
    title: 'ARCP Runtime v2.2.1',
    description: 'Hotfix: corrected event ordering bug when multiple runtimes emit traces into the same session stream simultaneously.',
    date: '2026-05-08',
    badge: { label: 'Patch', color: 'warning', variant: 'soft' },
    authors: [
      { name: 'Alinta Watson', description: 'Reliability', avatar: { src: 'https://i.pravatar.cc/40?u=alinta' } },
    ],
  },
  {
    title: 'ARCP Runtime v2.2.0',
    description: 'New /jobs/batch endpoint accepts up to 256 job payloads per request. Breaking: removed deprecated sync-mode lease API.',
    date: '2026-04-14',
    badge: { label: 'Breaking', color: 'error', variant: 'soft' },
    authors: [
      { name: 'Maren Holt', description: 'Runtime Core', avatar: { src: 'https://i.pravatar.cc/40?u=maren' } },
      { name: 'Dev Patel', description: 'Agent Scheduler', avatar: { src: 'https://i.pravatar.cc/40?u=dev' } },
      { name: 'Søren Kjær', description: 'Protocol Design', avatar: { src: 'https://i.pravatar.cc/40?u=soren' } },
    ],
  },
]

const singleVersion = versions[0]
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Full feed">
      <UChangelogVersions :versions="versions" :indicator-motion="false" class="w-full max-w-2xl" />
    </GallerySection>

    <GallerySection title="Single entry (UChangelogVersion)">
      <UChangelogVersion
        v-bind="singleVersion"
        class="w-full max-w-2xl"
      />
    </GallerySection>

    <GallerySection title="No indicator">
      <UChangelogVersions :versions="versions.slice(0, 2)" :indicator="false" :indicator-motion="false" class="w-full max-w-2xl" />
    </GallerySection>

    <GallerySection title="With badge variants">
      <div class="flex w-full max-w-2xl flex-col gap-4">
        <UChangelogVersion
          title="v2.4.0 — Latest"
          description="Distributed lease coordination lands in production."
          date="2026-06-10"
          :badge="{ label: 'Latest', color: 'primary', variant: 'solid' }"
          :indicator="false"
        />
        <UChangelogVersion
          title="v2.3.0 — Stable"
          description="Agent delegation now propagates session context."
          date="2026-05-22"
          :badge="{ label: 'Stable', color: 'success', variant: 'soft' }"
          :indicator="false"
        />
        <UChangelogVersion
          title="v2.2.1 — Patch"
          description="Event ordering fix for concurrent runtime trace emission."
          date="2026-05-08"
          :badge="{ label: 'Patch', color: 'warning', variant: 'soft' }"
          :indicator="false"
        />
        <UChangelogVersion
          title="v2.2.0 — Breaking"
          description="Removed deprecated sync-mode lease API."
          date="2026-04-14"
          :badge="{ label: 'Breaking', color: 'error', variant: 'soft' }"
          :indicator="false"
        />
      </div>
    </GallerySection>
  </div>
</template>
