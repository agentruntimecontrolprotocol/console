<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Default grid — PageCard items">
      <UPageGrid class="w-full">
        <UPageCard
          icon="i-material-symbols-robot-2-outline"
          title="Agent Runtime"
          description="Manages the full lifecycle of agent sessions, including spawn, suspend, and teardown."
        />
        <UPageCard
          icon="i-material-symbols-work-history-outline"
          title="Job Scheduler"
          description="Queues and dispatches jobs across available runtimes with priority-based routing."
        />
        <UPageCard
          icon="i-material-symbols-timeline-outline"
          title="Trace Collector"
          description="Captures span events from every agent hop for distributed tracing and replay."
        />
        <UPageCard
          icon="i-material-symbols-key-outline"
          title="Lease Manager"
          description="Issues and renews time-bounded leases to prevent orphaned agent sessions."
        />
        <UPageCard
          icon="i-material-symbols-monitor-heart-outline"
          title="Health Probe"
          description="Continuously polls runtime endpoints and removes unhealthy nodes from rotation."
        />
        <UPageCard
          icon="i-material-symbols-event-note-outline"
          title="Event Bus"
          description="Routes structured control-plane events to registered subscribers in real time."
        />
      </UPageGrid>
    </GallerySection>

    <GallerySection title="Highlighted cards">
      <UPageGrid class="w-full">
        <UPageCard
          icon="i-material-symbols-rocket-launch-outline"
          title="Launch Session"
          description="Bootstraps a new agent context and binds it to a runtime node."
          highlight
          highlight-color="primary"
        />
        <UPageCard
          icon="i-material-symbols-check-circle-outline"
          title="Job Complete"
          description="The job finished within its SLA window with all checkpoints verified."
          highlight
          highlight-color="success"
        />
        <UPageCard
          icon="i-material-symbols-warning-outline"
          title="Lease Expiring"
          description="This session's lease expires in under 30 seconds — renew or terminate."
          highlight
          highlight-color="warning"
        />
      </UPageGrid>
    </GallerySection>

    <GallerySection title="Spotlight effect">
      <UPageGrid class="w-full">
        <UPageCard
          icon="i-material-symbols-hub-outline"
          title="Control Plane"
          description="Central orchestrator that negotiates agent placement and session routing."
          spotlight
          spotlight-color="primary"
          variant="outline"
        />
        <UPageCard
          icon="i-material-symbols-device-hub-outline"
          title="Data Plane"
          description="High-throughput channel for streaming payloads between agent and runtime."
          spotlight
          spotlight-color="secondary"
          variant="outline"
        />
        <UPageCard
          icon="i-material-symbols-security-outline"
          title="Auth Layer"
          description="Validates tokens and enforces per-session capability grants on every call."
          spotlight
          spotlight-color="info"
          variant="outline"
        />
      </UPageGrid>
    </GallerySection>

    <GallerySection title="PageFeature items in grid">
      <UPageGrid class="w-full">
        <UPageFeature
          icon="i-material-symbols-bolt-outline"
          title="Sub-millisecond dispatch"
          description="Jobs are routed to idle runtimes in under 1 ms via the in-memory scheduler."
          orientation="vertical"
        />
        <UPageFeature
          icon="i-material-symbols-lock-outline"
          title="Zero-trust sessions"
          description="Every agent session is scoped to a signed lease — no implicit ambient authority."
          orientation="vertical"
        />
        <UPageFeature
          icon="i-material-symbols-sync-outline"
          title="Idempotent retries"
          description="The runtime deduplicates replayed jobs using content-addressed job IDs."
          orientation="vertical"
        />
        <UPageFeature
          icon="i-material-symbols-stacked-line-chart-outline"
          title="Structured traces"
          description="Every span carries W3C trace context for seamless OpenTelemetry export."
          orientation="vertical"
        />
      </UPageGrid>
    </GallerySection>
  </div>
</template>
