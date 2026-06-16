<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Default (no divide)">
      <UPageList class="w-full max-w-lg">
        <UPageFeature
          icon="i-material-symbols-robot-outline"
          title="Agent Runtime"
          description="Manages agent lifecycles, scheduling, and resource allocation across sessions."
        />
        <UPageFeature
          icon="i-material-symbols-timer-outline"
          title="Lease Manager"
          description="Tracks and renews job leases to prevent orphaned executions."
        />
        <UPageFeature
          icon="i-material-symbols-event-note-outline"
          title="Event Bus"
          description="Delivers ordered runtime events to subscribed agents and observers."
        />
      </UPageList>
    </GallerySection>

    <GallerySection title="With divide">
      <UPageList divide class="w-full max-w-lg">
        <UPageFeature
          icon="i-material-symbols-play-circle-outline"
          title="Job Dispatcher"
          description="Accepts inbound job requests and routes them to the appropriate runtime queue."
        />
        <UPageFeature
          icon="i-material-symbols-monitor-heart-outline"
          title="Health Probe"
          description="Polls agent sessions and emits trace events on unhealthy state transitions."
        />
        <UPageFeature
          icon="i-material-symbols-lock-outline"
          title="Token Gate"
          description="Validates capability tokens before granting agents access to protected resources."
        />
        <UPageFeature
          icon="i-material-symbols-tune-outline"
          title="Config Resolver"
          description="Merges environment, workspace, and per-job config at dispatch time."
        />
      </UPageList>
    </GallerySection>

    <GallerySection title="Realistic: Runtime capabilities">
      <UPageList divide class="w-full max-w-2xl">
        <UPageFeature
          icon="i-material-symbols-bolt-outline"
          title="Sub-millisecond dispatch"
          description="Jobs are dispatched to agents in under 1 ms via the ARCP runtime bus, eliminating cold-start overhead."
          orientation="horizontal"
        />
        <UPageFeature
          icon="i-material-symbols-sync-outline"
          title="Automatic lease renewal"
          description="The runtime renegotiates leases on behalf of long-running agents before expiry, keeping sessions alive without polling."
          orientation="horizontal"
        />
        <UPageFeature
          icon="i-material-symbols-search-outline"
          title="Distributed tracing"
          description="Every agent invocation emits structured trace spans, fully compatible with OpenTelemetry collectors."
          orientation="horizontal"
        />
        <UPageFeature
          icon="i-material-symbols-security-outline"
          title="Capability-scoped tokens"
          description="Fine-grained capability tokens limit agent access to only the resources declared in the job manifest."
          orientation="horizontal"
        />
      </UPageList>
    </GallerySection>
  </div>
</template>
