<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Vertical (default)">
      <div class="w-full rounded-lg border border-(--ui-border) overflow-hidden">
        <UPageHero
          headline="Agent Runtime Control Protocol"
          title="Orchestrate agents at scale"
          description="ARCP gives every agent a first-class runtime: jobs, leases, sessions, and traces — all through a single open protocol."
          :links="[
            { label: 'Get started', color: 'primary', icon: 'i-material-symbols-rocket-launch-outline' },
            { label: 'Read the spec', color: 'neutral', variant: 'outline', trailingIcon: 'i-material-symbols-arrow-forward' },
          ]"
        />
      </div>
    </GallerySection>

    <GallerySection title="Horizontal orientation">
      <div class="w-full rounded-lg border border-(--ui-border) overflow-hidden">
        <UPageHero
          orientation="horizontal"
          headline="Sessions & Leases"
          title="Stateful agent sessions with lease-backed guarantees"
          description="Sessions persist agent context across job boundaries. Leases ensure every runtime slot is reclaimed if a heartbeat is missed — no orphaned agents."
          :links="[
            { label: 'View session API', color: 'primary', variant: 'solid', icon: 'i-material-symbols-api' },
            { label: 'Learn about leases', color: 'neutral', variant: 'ghost', trailingIcon: 'i-material-symbols-open-in-new' },
          ]"
        >
          <div class="hidden lg:flex items-center justify-center rounded-xl bg-(--ui-bg-elevated) border border-(--ui-border) p-8 min-h-48">
            <div class="flex flex-col gap-3 w-full max-w-xs">
              <div class="flex items-center gap-2 text-sm text-(--ui-text-muted)">
                <UIcon name="i-material-symbols-radio-button-checked" class="text-success" />
                <span>session-4f2a · active</span>
              </div>
              <div class="flex items-center gap-2 text-sm text-(--ui-text-muted)">
                <UIcon name="i-material-symbols-timer-outline" class="text-warning" />
                <span>lease expires in 28 s</span>
              </div>
              <div class="flex items-center gap-2 text-sm text-(--ui-text-muted)">
                <UIcon name="i-material-symbols-analytics-outline" class="text-info" />
                <span>42 events · 3 traces</span>
              </div>
            </div>
          </div>
        </UPageHero>
      </div>
    </GallerySection>

    <GallerySection title="Horizontal reversed">
      <div class="w-full rounded-lg border border-(--ui-border) overflow-hidden">
        <UPageHero
          orientation="horizontal"
          :reverse="true"
          headline="Distributed Tracing"
          title="End-to-end visibility into every agent run"
          description="Every job emits structured trace spans. Correlate events across agents, runtimes, and tools without custom instrumentation."
          :links="[
            { label: 'Explore traces', color: 'primary', icon: 'i-material-symbols-account-tree-outline' },
          ]"
        >
          <div class="hidden lg:flex items-center justify-center rounded-xl bg-(--ui-bg-elevated) border border-(--ui-border) p-6 min-h-48">
            <div class="flex flex-col gap-2 w-full max-w-xs font-mono text-xs text-(--ui-text-muted)">
              <div class="flex items-center gap-2">
                <span class="text-primary">▶</span>
                <span>job.start</span>
                <span class="ml-auto">0 ms</span>
              </div>
              <div class="flex items-center gap-2 pl-4">
                <span class="text-info">▶</span>
                <span>tool.call</span>
                <span class="ml-auto">12 ms</span>
              </div>
              <div class="flex items-center gap-2 pl-8">
                <span class="text-info">▶</span>
                <span>http.fetch</span>
                <span class="ml-auto">38 ms</span>
              </div>
              <div class="flex items-center gap-2">
                <span class="text-success">✓</span>
                <span>job.complete</span>
                <span class="ml-auto">94 ms</span>
              </div>
            </div>
          </div>
        </UPageHero>
      </div>
    </GallerySection>

    <GallerySection title="Minimal — no links">
      <div class="w-full rounded-lg border border-(--ui-border) overflow-hidden">
        <UPageHero
          headline="Open Protocol"
          title="Bring your own runtime"
          description="Any language, any infrastructure. ARCP is transport-agnostic and built on open standards."
        />
      </div>
    </GallerySection>

    <GallerySection title="With body slot">
      <div class="w-full rounded-lg border border-(--ui-border) overflow-hidden">
        <UPageHero
          title="Runtime status"
          description="Live health across all connected agent runtimes."
          :links="[{ label: 'Open dashboard', color: 'primary', icon: 'i-material-symbols-dashboard-outline' }]"
        >
          <template #body>
            <div class="flex flex-wrap justify-center gap-4 mt-2">
              <UBadge color="success" variant="soft" size="lg" icon="i-material-symbols-check-circle-outline">3 runtimes online</UBadge>
              <UBadge color="info" variant="soft" size="lg" icon="i-material-symbols-work-outline">12 jobs running</UBadge>
              <UBadge color="warning" variant="soft" size="lg" icon="i-material-symbols-timer-outline">2 leases expiring</UBadge>
              <UBadge color="neutral" variant="soft" size="lg" icon="i-material-symbols-commit">847 events today</UBadge>
            </div>
          </template>
        </UPageHero>
      </div>
    </GallerySection>
  </div>
</template>
