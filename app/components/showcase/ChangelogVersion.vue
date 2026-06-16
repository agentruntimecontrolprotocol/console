<script setup lang="ts">
const versions = [
  {
    badge: { label: 'Major', color: 'error' as const, variant: 'solid' as const },
    date: '2026-06-01',
    title: 'ARCP Runtime v2.0 — Breaking Changes',
    description: 'Agent lease semantics overhauled. Session handshake now requires explicit capability negotiation. All existing SDK clients must upgrade before connecting to v2 clusters.',
    authors: [
      { name: 'Vera Castillo', description: 'Runtime Lead', avatar: { text: 'VC', color: 'primary' as const } },
      { name: 'Omar Rashid', description: 'Protocol Eng', avatar: { text: 'OR', color: 'secondary' as const } },
    ],
  },
  {
    badge: { label: 'Minor', color: 'info' as const, variant: 'soft' as const },
    date: '2026-05-15',
    title: 'Trace Streaming & Event Replay',
    description: 'Added real-time trace streaming over SSE. Agents can now replay historical events from a checkpoint without re-running the full job graph.',
    authors: [
      { name: 'Priya Nair', description: 'Observability', avatar: { text: 'PN', color: 'success' as const } },
    ],
  },
  {
    badge: { label: 'Patch', color: 'neutral' as const, variant: 'subtle' as const },
    date: '2026-05-02',
    title: 'Lease Renewal Race Condition Fix',
    description: 'Fixed a race condition where concurrent lease renewal requests from the same agent could result in duplicate leases being issued by the runtime.',
    authors: [
      { name: 'Kofi Mensah', description: 'Core SDK', avatar: { text: 'KM', color: 'warning' as const } },
    ],
  },
]

const minimalEntry = {
  date: '2026-04-20',
  title: 'Session Idle Timeout Configurable',
  description: 'Operators can now set per-session idle timeouts via the runtime config manifest.',
}
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Full entries">
      <div class="flex w-full max-w-2xl flex-col">
        <UChangelogVersion
          v-for="(v, i) in versions"
          :key="i"
          :badge="v.badge"
          :date="v.date"
          :title="v.title"
          :description="v.description"
          :authors="v.authors"
          :indicator="true"
        />
      </div>
    </GallerySection>

    <GallerySection title="Without indicator">
      <div class="flex w-full max-w-2xl flex-col gap-4">
        <UChangelogVersion
          :indicator="false"
          date="2026-03-10"
          title="Job Priority Lanes"
          description="Runtime now supports three job priority lanes: critical, standard, and background. Background jobs yield CPU to higher-priority lanes automatically."
          :badge="{ label: 'Minor', color: 'info', variant: 'soft' }"
          :authors="[{ name: 'Amara Lin', description: 'Scheduler', avatar: { text: 'AL', color: 'info' } }]"
        />
      </div>
    </GallerySection>

    <GallerySection title="Minimal (title + date only)">
      <div class="flex w-full max-w-2xl flex-col">
        <UChangelogVersion
          :date="minimalEntry.date"
          :title="minimalEntry.title"
          :description="minimalEntry.description"
        />
      </div>
    </GallerySection>

    <GallerySection title="Badge variants">
      <div class="flex w-full max-w-2xl flex-col">
        <UChangelogVersion
          date="2026-02-14"
          title="Agent Discovery via mDNS"
          description="Agents can now announce themselves on the local subnet using mDNS, enabling zero-config runtime discovery in development environments."
          :badge="{ label: 'Experimental', color: 'warning', variant: 'outline' }"
          :authors="[{ name: 'Dev Team', avatar: { icon: 'i-material-symbols-group-outline' } }]"
        />
        <UChangelogVersion
          date="2026-01-30"
          title="Deprecation: Legacy Control Plane API"
          description="The v0 control plane API endpoints are deprecated and will be removed in v3. Migrate to the v2 gRPC interface before the next major release."
          :badge="{ label: 'Deprecated', color: 'error', variant: 'soft' }"
        />
      </div>
    </GallerySection>

    <GallerySection title="With actions slot">
      <div class="flex w-full max-w-2xl flex-col">
        <UChangelogVersion
          date="2026-01-10"
          title="OpenTelemetry Export Support"
          description="Traces and spans from ARCP runtimes can now be exported directly to any OTLP-compatible collector such as Grafana Tempo or Honeycomb."
          :badge="{ label: 'New', color: 'success', variant: 'solid' }"
          :authors="[{ name: 'Priya Nair', description: 'Observability', avatar: { text: 'PN', color: 'success' } }]"
        >
          <template #actions>
            <div class="flex gap-2 mt-2">
              <UButton size="xs" variant="outline" icon="i-material-symbols-open-in-new" trailing>Read more</UButton>
              <UButton size="xs" variant="ghost" color="neutral" icon="i-material-symbols-code">View diff</UButton>
            </div>
          </template>
        </UChangelogVersion>
      </div>
    </GallerySection>
  </div>
</template>
