<script setup lang="ts">
import { ref } from 'vue'

const sessionMessages = [
  {
    id: 'sp-1',
    role: 'user',
    parts: [{ type: 'text' as const, text: 'Initialize a runtime session for job arcp-job-7f3a.' }],
  },
  {
    id: 'sp-2',
    role: 'assistant',
    parts: [{ type: 'text' as const, text: 'Session arcp-sess-9c2b initialized. Lease granted for 60 s. Job queued.' }],
  },
  {
    id: 'sp-3',
    role: 'user',
    parts: [{ type: 'text' as const, text: 'What is the current trace status?' }],
  },
  {
    id: 'sp-4',
    role: 'assistant',
    parts: [{ type: 'text' as const, text: 'Trace arcp-trace-d41e is active — 3 spans recorded: session.init, lease.acquire, job.dispatch. No errors.' }],
  },
]

const promptValue = ref('')

const withPromptMessages = [
  {
    id: 'wp-1',
    role: 'user',
    parts: [{ type: 'text' as const, text: 'List all agents in the runtime pool.' }],
  },
  {
    id: 'wp-2',
    role: 'assistant',
    parts: [{ type: 'text' as const, text: 'Agents: alpha (idle), beta (running job-4b2d), gamma (error — lease expired).' }],
  },
]

const streamingMessages = [
  {
    id: 'st-1',
    role: 'user',
    parts: [{ type: 'text' as const, text: 'Renew the lease for session arcp-sess-9c2b.' }],
  },
  {
    id: 'st-2',
    role: 'assistant',
    parts: [{ type: 'text' as const, text: 'Renewing lease…' }],
  },
]

const withActionsMessages = [
  {
    id: 'wa-1',
    role: 'user',
    parts: [{ type: 'text' as const, text: 'Show the event log for the last job dispatch.' }],
  },
  {
    id: 'wa-2',
    role: 'assistant',
    parts: [{ type: 'text' as const, text: 'Events: job.submitted 14:01:03Z, lease.acquired 14:01:04Z, job.started 14:01:05Z, job.completed 14:01:47Z. Duration: 44 s.' }],
  },
]

const withActionsAssistant = {
  side: 'left' as const,
  variant: 'naked' as const,
  icon: 'i-material-symbols-smart-toy-outline',
  actions: [
    { icon: 'i-material-symbols-content-copy-outline', label: 'Copy' },
    { icon: 'i-material-symbols-thumb-up-outline', label: 'Helpful' },
    { icon: 'i-material-symbols-refresh', label: 'Re-run' },
  ],
}
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Basic palette (messages only)">
      <UChatPalette class="w-full max-w-2xl rounded-lg border border-(--ui-border) bg-(--ui-bg)" style="height: 280px;">
        <UChatMessages
          :messages="sessionMessages"
          :should-scroll-to-bottom="false"
          :auto-scroll="false"
        />
      </UChatPalette>
    </GallerySection>

    <GallerySection title="With prompt slot">
      <UChatPalette class="w-full max-w-2xl rounded-lg border border-(--ui-border) bg-(--ui-bg)" style="height: 320px;">
        <UChatMessages
          :messages="withPromptMessages"
          :should-scroll-to-bottom="false"
          :auto-scroll="false"
        />
        <template #prompt>
          <UChatPrompt
            v-model="promptValue"
            placeholder="Send a message to the agent runtime…"
            variant="outline"
            autoresize
          />
        </template>
      </UChatPalette>
    </GallerySection>

    <GallerySection title="Streaming / submitted state">
      <UChatPalette class="w-full max-w-2xl rounded-lg border border-(--ui-border) bg-(--ui-bg)" style="height: 240px;">
        <UChatMessages
          :messages="streamingMessages"
          status="submitted"
          :should-scroll-to-bottom="false"
          :auto-scroll="false"
        />
      </UChatPalette>
    </GallerySection>

    <GallerySection title="With message actions">
      <UChatPalette class="w-full max-w-2xl rounded-lg border border-(--ui-border) bg-(--ui-bg)" style="height: 240px;">
        <UChatMessages
          :messages="withActionsMessages"
          :assistant="withActionsAssistant"
          :should-scroll-to-bottom="false"
          :auto-scroll="false"
        />
      </UChatPalette>
    </GallerySection>

    <GallerySection title="Compact palette with prompt">
      <UChatPalette class="w-full max-w-2xl rounded-lg border border-(--ui-border) bg-(--ui-bg)" style="height: 300px;">
        <UChatMessages
          :messages="sessionMessages"
          compact
          :should-scroll-to-bottom="false"
          :auto-scroll="false"
        />
        <template #prompt>
          <UChatPrompt
            placeholder="Query the runtime…"
            variant="outline"
          />
        </template>
      </UChatPalette>
    </GallerySection>
  </div>
</template>
