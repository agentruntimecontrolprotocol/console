<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Basic">
      <UTooltip text="Dispatches the agent job to the runtime queue">
        <UButton icon="i-material-symbols-rocket-launch-outline">Launch job</UButton>
      </UTooltip>

      <UTooltip text="Terminate the running session immediately">
        <UButton icon="i-material-symbols-stop-circle-outline" color="error" variant="soft">Kill session</UButton>
      </UTooltip>

      <UTooltip text="View agent trace and span timeline">
        <UButton icon="i-material-symbols-timeline" color="neutral" variant="outline">Traces</UButton>
      </UTooltip>
    </GallerySection>

    <GallerySection title="Placement">
      <UTooltip text="Top — agent lease remaining" :content="{ side: 'top' }">
        <UButton variant="outline" color="neutral">Top</UButton>
      </UTooltip>

      <UTooltip text="Right — runtime node id" :content="{ side: 'right' }">
        <UButton variant="outline" color="neutral">Right</UButton>
      </UTooltip>

      <UTooltip text="Bottom — session span count" :content="{ side: 'bottom' }">
        <UButton variant="outline" color="neutral">Bottom</UButton>
      </UTooltip>

      <UTooltip text="Left — job queue depth" :content="{ side: 'left' }">
        <UButton variant="outline" color="neutral">Left</UButton>
      </UTooltip>
    </GallerySection>

    <GallerySection title="With keyboard shortcut">
      <UTooltip text="Run agent" :kbds="['meta', 'R']">
        <UButton icon="i-material-symbols-play-arrow-outline" color="primary">Run</UButton>
      </UTooltip>

      <UTooltip text="Pause execution" :kbds="['meta', 'P']">
        <UButton icon="i-material-symbols-pause-circle-outline" color="warning" variant="soft">Pause</UButton>
      </UTooltip>

      <UTooltip text="Open command palette" :kbds="['meta', 'K']">
        <UButton icon="i-material-symbols-search" color="neutral" variant="ghost">Search</UButton>
      </UTooltip>
    </GallerySection>

    <GallerySection title="With arrow">
      <UTooltip text="Renew lease before expiry" :arrow="true">
        <UButton icon="i-material-symbols-autorenew" color="success" variant="soft">Renew lease</UButton>
      </UTooltip>

      <UTooltip text="Inspect runtime event log" :arrow="true" :content="{ side: 'top' }">
        <UButton icon="i-material-symbols-event-note-outline" color="info" variant="soft">Events</UButton>
      </UTooltip>
    </GallerySection>

    <GallerySection title="Delay duration">
      <UTooltip text="Instant — no hover delay" :delay-duration="0">
        <UButton variant="outline" color="neutral" size="sm">Instant</UButton>
      </UTooltip>

      <UTooltip text="Default 700 ms delay">
        <UButton variant="outline" color="neutral" size="sm">Default</UButton>
      </UTooltip>

      <UTooltip text="Slow — 1500 ms delay" :delay-duration="1500">
        <UButton variant="outline" color="neutral" size="sm">Slow</UButton>
      </UTooltip>
    </GallerySection>

    <GallerySection title="Rich content slot">
      <UTooltip>
        <UButton icon="i-material-symbols-info-outline" color="neutral" variant="ghost">Agent info</UButton>
        <template #content>
          <div class="flex flex-col gap-1 p-1 text-xs">
            <p class="font-semibold text-highlighted">arcp://agent/summarizer-v2</p>
            <p class="text-muted">Runtime: us-east-1 · Node: n-04f2</p>
            <p class="text-muted">Lease: 58 s remaining</p>
          </div>
        </template>
      </UTooltip>

      <UTooltip>
        <UButton icon="i-material-symbols-account-tree-outline" color="neutral" variant="ghost">Session graph</UButton>
        <template #content>
          <div class="flex flex-col gap-1 p-1 text-xs">
            <p class="font-semibold text-highlighted">Session: ses_8b3af1c</p>
            <p class="text-muted">Spans: 14 · Errors: 0</p>
            <p class="text-muted">Duration: 3.2 s</p>
          </div>
        </template>
      </UTooltip>
    </GallerySection>
  </div>
</template>
