<script setup lang="ts">
const colors = ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'] as const
const variants = ['solid', 'outline', 'soft', 'subtle'] as const
const sizes = ['sm', 'md', 'lg'] as const
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Variants">
      <div class="flex flex-wrap gap-2 items-center">
        <UKbd v-for="v in variants" :key="v" :variant="v" color="primary">{{ v }}</UKbd>
      </div>
    </GallerySection>

    <GallerySection title="Colors">
      <div class="flex flex-wrap gap-2 items-center">
        <UKbd v-for="c in colors" :key="c" :color="c" variant="soft">{{ c }}</UKbd>
      </div>
    </GallerySection>

    <GallerySection title="Sizes">
      <div class="flex flex-wrap gap-2 items-center">
        <UKbd v-for="s in sizes" :key="s" :size="s">{{ s }}</UKbd>
      </div>
    </GallerySection>

    <GallerySection title="Special keys">
      <div class="flex flex-wrap gap-2 items-center">
        <UKbd value="meta" />
        <UKbd value="shift" />
        <UKbd value="ctrl" />
        <UKbd value="alt" />
        <UKbd value="enter" />
        <UKbd value="escape" />
        <UKbd value="tab" />
        <UKbd value="arrowup" />
        <UKbd value="arrowdown" />
        <UKbd value="arrowleft" />
        <UKbd value="arrowright" />
      </div>
    </GallerySection>

    <GallerySection title="ARCP shortcuts">
      <div class="flex flex-col gap-4">
        <div class="flex items-center gap-2 text-sm text-muted">
          <span class="w-48 text-default">Submit job</span>
          <UKbd value="meta" />
          <UKbd>J</UKbd>
        </div>
        <div class="flex items-center gap-2 text-sm text-muted">
          <span class="w-48 text-default">Cancel agent run</span>
          <UKbd value="meta" />
          <UKbd value="shift" />
          <UKbd>X</UKbd>
        </div>
        <div class="flex items-center gap-2 text-sm text-muted">
          <span class="w-48 text-default">Open trace view</span>
          <UKbd value="meta" />
          <UKbd>T</UKbd>
        </div>
        <div class="flex items-center gap-2 text-sm text-muted">
          <span class="w-48 text-default">Renew session lease</span>
          <UKbd value="meta" />
          <UKbd value="alt" />
          <UKbd>R</UKbd>
        </div>
        <div class="flex items-center gap-2 text-sm text-muted">
          <span class="w-48 text-default">Focus event log</span>
          <UKbd value="ctrl" />
          <UKbd>E</UKbd>
        </div>
      </div>
    </GallerySection>

    <GallerySection title="Inline usage">
      <p class="text-sm text-muted max-w-prose">
        Press <UKbd size="sm" value="meta" /> <UKbd size="sm">K</UKbd> to open the command palette.
        Use <UKbd size="sm">Tab</UKbd> to cycle through active runtimes, and
        <UKbd size="sm" value="enter" /> to attach to a session.
        Hit <UKbd size="sm" value="escape" /> to disconnect without terminating the agent.
      </p>
    </GallerySection>

    <GallerySection title="Colored states">
      <div class="flex flex-wrap gap-3 items-center">
        <UKbd color="success" variant="soft">Job OK</UKbd>
        <UKbd color="warning" variant="soft">Lease low</UKbd>
        <UKbd color="error" variant="soft">Fault</UKbd>
        <UKbd color="info" variant="soft">Trace</UKbd>
        <UKbd color="primary" variant="solid">Active</UKbd>
        <UKbd color="neutral" variant="outline">Idle</UKbd>
      </div>
    </GallerySection>
  </div>
</template>
