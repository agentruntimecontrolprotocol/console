<script setup lang="ts">
const variants = ['solid', 'outline', 'soft', 'subtle', 'naked'] as const
const colors = ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'] as const

const userParts = [{ type: 'text' as const, text: 'Run the ingestion job for dataset-7f3a and report back when it completes.' }]
const assistantParts = [{ type: 'text' as const, text: 'Acknowledged. Dispatching job-9e1c to the runtime pool. I will emit a completion event when the lease resolves.' }]
const errorParts = [{ type: 'text' as const, text: 'Session terminated unexpectedly — the agent lease expired before the trace could be committed.' }]
const warningParts = [{ type: 'text' as const, text: 'Runtime capacity at 87%. New job submissions may be queued.' }]

const actionsParts = [{ type: 'text' as const, text: 'Job job-4b2d finished in 1.3 s with status COMPLETED. Trace ID: trc-00f9.' }]
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Sides">
      <div class="flex w-full max-w-2xl flex-col gap-2">
        <UChatMessage
          id="msg-left"
          role="assistant"
          side="left"
          variant="naked"
          :parts="assistantParts"
          icon="i-material-symbols-smart-toy-outline"
        />
        <UChatMessage
          id="msg-right"
          role="user"
          side="right"
          variant="soft"
          color="primary"
          :parts="userParts"
        />
      </div>
    </GallerySection>

    <GallerySection title="Variants">
      <div class="flex w-full max-w-xl flex-col gap-3">
        <UChatMessage
          v-for="v in variants"
          :key="v"
          :id="`msg-variant-${v}`"
          role="assistant"
          :variant="v"
          color="primary"
          :parts="[{ type: 'text', text: `variant: ${v} — agent runtime accepted the job.` }]"
        />
      </div>
    </GallerySection>

    <GallerySection title="Colors">
      <div class="flex w-full max-w-xl flex-col gap-3">
        <UChatMessage
          v-for="c in colors"
          :key="c"
          :id="`msg-color-${c}`"
          role="assistant"
          variant="soft"
          :color="c"
          :parts="[{ type: 'text', text: `color: ${c} — session event emitted.` }]"
        />
      </div>
    </GallerySection>

    <GallerySection title="With avatar">
      <div class="flex w-full max-w-2xl flex-col gap-2">
        <UChatMessage
          id="msg-avatar-assistant"
          role="assistant"
          side="left"
          variant="naked"
          :parts="assistantParts"
          :avatar="{ text: 'AI', color: 'primary' }"
        />
        <UChatMessage
          id="msg-avatar-user"
          role="user"
          side="right"
          variant="soft"
          color="neutral"
          :parts="userParts"
          :avatar="{ text: 'NF', color: 'neutral' }"
        />
      </div>
    </GallerySection>

    <GallerySection title="With icon">
      <div class="flex w-full max-w-2xl flex-col gap-2">
        <UChatMessage
          id="msg-icon-warning"
          role="assistant"
          side="left"
          variant="subtle"
          color="warning"
          :parts="warningParts"
          icon="i-material-symbols-warning-outline"
        />
        <UChatMessage
          id="msg-icon-error"
          role="assistant"
          side="left"
          variant="subtle"
          color="error"
          :parts="errorParts"
          icon="i-material-symbols-error-outline"
        />
      </div>
    </GallerySection>

    <GallerySection title="With actions">
      <div class="flex w-full max-w-2xl">
        <UChatMessage
          id="msg-actions"
          role="assistant"
          side="left"
          variant="naked"
          :parts="actionsParts"
          icon="i-material-symbols-smart-toy-outline"
          :actions="[
            { icon: 'i-material-symbols-content-copy-outline', label: 'Copy trace ID' },
            { icon: 'i-material-symbols-refresh', label: 'Re-run job' },
            { icon: 'i-material-symbols-thumb-up-outline', label: 'Mark as good' },
          ]"
        />
      </div>
    </GallerySection>

    <GallerySection title="Compact">
      <div class="flex w-full max-w-2xl flex-col gap-1">
        <UChatMessage
          id="msg-compact-user"
          role="user"
          side="right"
          variant="soft"
          color="primary"
          compact
          :parts="userParts"
        />
        <UChatMessage
          id="msg-compact-assistant"
          role="assistant"
          side="left"
          variant="naked"
          compact
          :parts="assistantParts"
          icon="i-material-symbols-smart-toy-outline"
        />
      </div>
    </GallerySection>

    <GallerySection title="Realistic conversation">
      <div class="flex w-full max-w-2xl flex-col gap-2">
        <UChatMessage
          id="conv-1"
          role="user"
          side="right"
          variant="soft"
          color="primary"
          :parts="[{ type: 'text', text: 'How many active sessions are currently running?' }]"
          :avatar="{ text: 'NF', color: 'neutral' }"
        />
        <UChatMessage
          id="conv-2"
          role="assistant"
          side="left"
          variant="naked"
          :parts="[{ type: 'text', text: 'There are 14 active sessions across 3 runtime clusters. 2 sessions have leases expiring within the next 60 seconds.' }]"
          :avatar="{ text: 'AI', color: 'primary' }"
        />
        <UChatMessage
          id="conv-3"
          role="user"
          side="right"
          variant="soft"
          color="primary"
          :parts="[{ type: 'text', text: 'Renew all expiring leases and send me the trace IDs.' }]"
          :avatar="{ text: 'NF', color: 'neutral' }"
        />
        <UChatMessage
          id="conv-4"
          role="assistant"
          side="left"
          variant="naked"
          :parts="[{ type: 'text', text: 'Done. Leases renewed:\n• trc-00a1 → session ses-3f2b (expires +5 min)\n• trc-00a2 → session ses-7c9d (expires +5 min)' }]"
          :avatar="{ text: 'AI', color: 'primary' }"
          :actions="[
            { icon: 'i-material-symbols-content-copy-outline', label: 'Copy' },
            { icon: 'i-material-symbols-thumb-up-outline', label: 'Good response' },
          ]"
        />
      </div>
    </GallerySection>
  </div>
</template>
