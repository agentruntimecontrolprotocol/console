<script setup lang="ts">
const variants = ['outline', 'soft', 'subtle', 'ghost', 'solid', 'naked'] as const
const highlightColors = ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'] as const
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Variants">
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 w-full">
        <UPageCard
          v-for="v in variants"
          :key="v"
          :variant="v"
          :icon="v === 'solid' ? 'i-material-symbols-bolt' : 'i-material-symbols-lan-outline'"
          :title="`${v.charAt(0).toUpperCase() + v.slice(1)} card`"
          description="Agent runtime session dispatched to the execution pool."
        />
      </div>
    </GallerySection>

    <GallerySection title="Highlight colors">
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 w-full">
        <UPageCard
          v-for="c in highlightColors"
          :key="c"
          highlight
          :highlight-color="c"
          :icon="'i-material-symbols-circle-outline'"
          :title="`${c} highlight`"
          description="Runtime lease bound to this session's execution context."
        />
      </div>
    </GallerySection>

    <GallerySection title="Spotlight effect">
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 w-full">
        <UPageCard
          spotlight
          spotlight-color="primary"
          variant="outline"
          icon="i-material-symbols-radar"
          title="Live trace"
          description="Hover to see the spotlight follow your cursor across the card border."
        />
        <UPageCard
          spotlight
          spotlight-color="success"
          variant="subtle"
          icon="i-material-symbols-check-circle-outline"
          title="Job completed"
          description="Agent finished execution within lease window. Trace events flushed."
        />
        <UPageCard
          spotlight
          spotlight-color="warning"
          variant="soft"
          icon="i-material-symbols-timer-outline"
          title="Lease expiring"
          description="Remaining TTL is under 30 s. Renew or the session will be reclaimed."
        />
      </div>
    </GallerySection>

    <GallerySection title="Horizontal orientation">
      <div class="flex flex-col gap-4 w-full max-w-2xl">
        <UPageCard
          orientation="horizontal"
          variant="outline"
          icon="i-material-symbols-account-tree-outline"
          title="Agent topology"
          description="View the full directed graph of agents, sub-agents, and tool bindings for this runtime session."
        >
          <template #footer>
            <UButton size="sm" variant="soft" icon="i-material-symbols-open-in-new">Inspect graph</UButton>
          </template>
        </UPageCard>

        <UPageCard
          orientation="horizontal"
          :reverse="true"
          variant="subtle"
          icon="i-material-symbols-event-list-outline"
          title="Event stream (reversed)"
          description="Real-time ARCP events emitted by the runtime — tool calls, state transitions, and checkpoints."
        >
          <template #footer>
            <UButton size="sm" color="neutral" variant="ghost" icon="i-material-symbols-history">View history</UButton>
          </template>
        </UPageCard>
      </div>
    </GallerySection>

    <GallerySection title="With slots">
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 w-full max-w-3xl">
        <UPageCard variant="soft" icon="i-material-symbols-robot-2-outline" title="Agent · gpt-router-v2" description="Handles dynamic tool selection and sub-agent delegation.">
          <template #footer>
            <div class="flex items-center gap-2 flex-wrap">
              <UBadge color="success" variant="soft" size="sm">Running</UBadge>
              <UBadge color="neutral" variant="outline" size="sm">3 tools</UBadge>
              <UBadge color="info" variant="soft" size="sm">2 sub-agents</UBadge>
            </div>
          </template>
        </UPageCard>

        <UPageCard variant="soft" icon="i-material-symbols-memory-outline" title="Runtime · us-east-1a" description="Stateful execution environment with 4 vCPU, 8 GB RAM, ephemeral FS.">
          <template #footer>
            <div class="flex items-center gap-2 flex-wrap">
              <UBadge color="primary" variant="soft" size="sm">Active</UBadge>
              <UBadge color="warning" variant="soft" size="sm">82% mem</UBadge>
            </div>
          </template>
        </UPageCard>

        <UPageCard
          variant="outline"
          highlight
          highlight-color="error"
          icon="i-material-symbols-error-outline"
          title="Job · ingest-pipeline#448"
          description="Failed during tool execution — exceeded max retries for external API call."
        >
          <template #footer>
            <div class="flex gap-2">
              <UButton size="xs" color="error" variant="soft" icon="i-material-symbols-restart-alt">Retry</UButton>
              <UButton size="xs" color="neutral" variant="ghost">View trace</UButton>
            </div>
          </template>
        </UPageCard>

        <UPageCard
          variant="outline"
          highlight
          highlight-color="success"
          icon="i-material-symbols-task-alt"
          title="Job · summarise-docs#447"
          description="Completed in 4.2 s. Output stored in session artifact store."
        >
          <template #footer>
            <div class="flex gap-2">
              <UButton size="xs" color="success" variant="soft" icon="i-material-symbols-download">Download</UButton>
              <UButton size="xs" color="neutral" variant="ghost">View trace</UButton>
            </div>
          </template>
        </UPageCard>
      </div>
    </GallerySection>

    <GallerySection title="Linkable cards">
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-3 w-full max-w-3xl">
        <UPageCard
          to="#sessions"
          variant="outline"
          icon="i-material-symbols-swap-horiz"
          title="Sessions"
          description="Inspect active and past runtime sessions."
        />
        <UPageCard
          to="#jobs"
          variant="outline"
          icon="i-material-symbols-work-outline"
          title="Jobs"
          description="Monitor queued, running, and finished jobs."
        />
        <UPageCard
          to="#traces"
          variant="outline"
          icon="i-material-symbols-account-tree"
          title="Traces"
          description="Drill into per-step execution traces and tool calls."
        />
      </div>
    </GallerySection>
  </div>
</template>
