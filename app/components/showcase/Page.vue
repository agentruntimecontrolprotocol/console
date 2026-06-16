<template>
  <div class="flex flex-col gap-8">

    <GallerySection title="UPage layout (left aside + body + right aside)">
      <UPage class="w-full border border-neutral-200 dark:border-neutral-700 rounded-lg overflow-hidden min-h-48">
        <template #left>
          <UPageAside class="p-4">
            <div class="text-xs font-semibold text-neutral-500 uppercase tracking-wide mb-2">Runtimes</div>
            <ul class="space-y-1 text-sm text-neutral-700 dark:text-neutral-300">
              <li class="flex items-center gap-2">
                <UIcon name="i-material-symbols-circle" class="text-success" />
                prod-us-east-1
              </li>
              <li class="flex items-center gap-2">
                <UIcon name="i-material-symbols-circle" class="text-success" />
                prod-eu-west-1
              </li>
              <li class="flex items-center gap-2">
                <UIcon name="i-material-symbols-circle" class="text-warning" />
                staging-us-east-1
              </li>
            </ul>
          </UPageAside>
        </template>

        <UPageBody class="p-4">
          <p class="text-sm text-neutral-600 dark:text-neutral-400">
            Active sessions: <strong>142</strong> &mdash; Pending jobs: <strong>37</strong> &mdash; Leases expiring: <strong>4</strong>
          </p>
        </UPageBody>

        <template #right>
          <UPageAside class="p-4">
            <div class="text-xs font-semibold text-neutral-500 uppercase tracking-wide mb-2">Quick links</div>
            <ul class="space-y-1 text-sm text-primary">
              <li>Traces</li>
              <li>Events</li>
              <li>Audit log</li>
            </ul>
          </UPageAside>
        </template>
      </UPage>
    </GallerySection>

    <GallerySection title="UPageHeader">
      <div class="w-full max-w-2xl">
        <UPageHeader
          headline="Agent Runtime"
          title="Session Control Panel"
          description="Manage leases, dispatch jobs, and inspect live traces across all connected runtimes."
          :links="[
            { label: 'Dispatch job', icon: 'i-material-symbols-rocket-launch-outline', color: 'primary' },
            { label: 'View traces', icon: 'i-material-symbols-monitoring', color: 'neutral', variant: 'outline' },
          ]"
        />
      </div>
    </GallerySection>

    <GallerySection title="UPageHero — vertical (default)">
      <div class="w-full max-w-2xl">
        <UPageHero
          headline="Open Protocol"
          title="Build agents that scale"
          description="ARCP gives every agent a typed session, durable lease, and observable event stream — from local dev to global fleet."
          :links="[
            { label: 'Get started', icon: 'i-material-symbols-rocket-launch-outline', color: 'primary', size: 'lg' },
            { label: 'Read the spec', icon: 'i-material-symbols-description-outline', color: 'neutral', variant: 'ghost', size: 'lg' },
          ]"
        />
      </div>
    </GallerySection>

    <GallerySection title="UPageHero — horizontal">
      <div class="w-full max-w-3xl">
        <UPageHero
          orientation="horizontal"
          headline="Runtime v2"
          title="Zero-downtime lease handoff"
          description="Hot-swap the agent holding a lease without dropping a single event. Sessions stay alive; only the executor changes."
          :links="[
            { label: 'Try it now', color: 'primary', size: 'lg' },
          ]"
        >
          <div class="rounded-xl bg-neutral-100 dark:bg-neutral-800 p-6 text-center text-sm text-neutral-500">
            lease handoff diagram
          </div>
        </UPageHero>
      </div>
    </GallerySection>

    <GallerySection title="UPageSection — vertical with features">
      <div class="w-full max-w-3xl">
        <UPageSection
          headline="Core primitives"
          title="Everything an agent needs"
          description="ARCP standardises the building blocks so you can focus on agent logic, not infrastructure plumbing."
          :features="[
            { icon: 'i-material-symbols-timer-outline', title: 'Durable leases', description: 'Heartbeat-renewed leases prevent zombie jobs.' },
            { icon: 'i-material-symbols-event-outline', title: 'Typed events', description: 'Schema-validated event streams with replay support.' },
            { icon: 'i-material-symbols-monitoring', title: 'Live traces', description: 'Structured spans emitted by every runtime operation.' },
            { icon: 'i-material-symbols-security-outline', title: 'Scoped credentials', description: 'Per-session tokens auto-rotated on lease renewal.' },
          ]"
        />
      </div>
    </GallerySection>

    <GallerySection title="UPageSection — horizontal">
      <div class="w-full max-w-3xl">
        <UPageSection
          orientation="horizontal"
          icon="i-material-symbols-hub-outline"
          title="Multi-runtime federation"
          description="Route jobs to the nearest healthy runtime and fall back automatically when a node goes offline."
          :links="[{ label: 'Learn more', color: 'primary', variant: 'outline' }]"
        >
          <div class="rounded-xl bg-neutral-100 dark:bg-neutral-800 p-6 text-center text-sm text-neutral-500 w-full">
            topology map
          </div>
        </UPageSection>
      </div>
    </GallerySection>

    <GallerySection title="UPageCard — vertical grid">
      <UPageGrid class="w-full max-w-3xl">
        <UPageCard
          icon="i-material-symbols-rocket-launch-outline"
          title="Job dispatcher"
          description="Enqueue, schedule, and retry jobs with configurable back-off across any registered runtime."
          :highlight="true"
          highlight-color="primary"
        />
        <UPageCard
          icon="i-material-symbols-timer-outline"
          title="Lease manager"
          description="Issue, renew, and revoke leases. Configurable TTL and heartbeat intervals per session type."
          :highlight="true"
          highlight-color="info"
        />
        <UPageCard
          icon="i-material-symbols-monitoring"
          title="Trace explorer"
          description="Browse structured spans, filter by session or agent ID, and export to OTLP-compatible sinks."
          :highlight="true"
          highlight-color="success"
        />
      </UPageGrid>
    </GallerySection>

    <GallerySection title="UPageCard — horizontal with spotlight">
      <div class="w-full max-w-2xl">
        <UPageCard
          orientation="horizontal"
          icon="i-material-symbols-hub-outline"
          title="Event bus"
          description="Publish and subscribe to typed runtime events. Guaranteed delivery with at-least-once semantics and configurable dead-letter queues."
          :spotlight="true"
          spotlight-color="primary"
          variant="soft"
        />
      </div>
    </GallerySection>

    <GallerySection title="UPageFeature — horizontal (default)">
      <div class="w-full max-w-xl flex flex-col gap-4">
        <UPageFeature
          icon="i-material-symbols-bolt-outline"
          title="Sub-millisecond dispatch"
          description="Jobs are accepted and queued in under 1 ms on co-located runtimes."
        />
        <UPageFeature
          icon="i-material-symbols-shield-outline"
          title="End-to-end encryption"
          description="All agent payloads are encrypted in transit and at rest using rotating session keys."
        />
        <UPageFeature
          icon="i-material-symbols-sync-outline"
          title="Automatic failover"
          description="The runtime detects missed heartbeats and re-assigns the lease within one TTL window."
        />
      </div>
    </GallerySection>

    <GallerySection title="UPageCTA">
      <div class="w-full max-w-2xl">
        <UPageCTA
          title="Ready to run your first agent?"
          description="Spin up a local ARCP runtime in seconds and dispatch your first job with the SDK of your choice."
          :links="[
            { label: 'Quick-start guide', color: 'primary', size: 'lg', icon: 'i-material-symbols-rocket-launch-outline' },
            { label: 'Browse SDKs', color: 'neutral', variant: 'ghost', size: 'lg', icon: 'i-material-symbols-code-outline' },
          ]"
        />
      </div>
    </GallerySection>

  </div>
</template>
