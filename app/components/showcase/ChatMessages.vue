<script setup lang="ts">
const sessionMessages = [
  {
    id: 'msg-1',
    role: 'user',
    parts: [{ type: 'text', text: 'Initialize a new agent runtime session for job arcp-job-7f3a.' }],
  },
  {
    id: 'msg-2',
    role: 'assistant',
    parts: [{ type: 'text', text: 'Session arcp-sess-9c2b initialized. Runtime is ready. Job arcp-job-7f3a has been queued with a 60-second lease.' }],
  },
  {
    id: 'msg-3',
    role: 'user',
    parts: [{ type: 'text', text: 'What is the current trace status for this job?' }],
  },
  {
    id: 'msg-4',
    role: 'assistant',
    parts: [{ type: 'text', text: 'Trace arcp-trace-d41e is active. 3 spans recorded: session.init, lease.acquire, and job.dispatch. No errors detected.' }],
  },
]

const streamingMessages = [
  {
    id: 'stream-1',
    role: 'user',
    parts: [{ type: 'text', text: 'Renew the lease for session arcp-sess-9c2b.' }],
  },
  {
    id: 'stream-2',
    role: 'assistant',
    parts: [{ type: 'text', text: 'Renewing lease…' }],
  },
]

const compactMessages = [
  {
    id: 'compact-1',
    role: 'user',
    parts: [{ type: 'text', text: 'List active agents.' }],
  },
  {
    id: 'compact-2',
    role: 'assistant',
    parts: [{ type: 'text', text: 'Agents: arcp-agent-alpha (idle), arcp-agent-beta (running), arcp-agent-gamma (error).' }],
  },
  {
    id: 'compact-3',
    role: 'user',
    parts: [{ type: 'text', text: 'Restart arcp-agent-gamma.' }],
  },
  {
    id: 'compact-4',
    role: 'assistant',
    parts: [{ type: 'text', text: 'arcp-agent-gamma restarted. New session arcp-sess-1a4f opened.' }],
  },
]

const withActionsMessages = [
  {
    id: 'action-1',
    role: 'user',
    parts: [{ type: 'text', text: 'Show the event log for the last job dispatch.' }],
  },
  {
    id: 'action-2',
    role: 'assistant',
    parts: [{ type: 'text', text: 'Event log: job.submitted at 14:01:03Z, lease.acquired at 14:01:04Z, job.started at 14:01:05Z, job.completed at 14:01:47Z. Total duration: 44s.' }],
  },
]

const withActionsAssistantProps = {
  side: 'left' as const,
  variant: 'soft' as const,
  actions: [
    { icon: 'i-material-symbols-content-copy-outline', label: 'Copy' },
    { icon: 'i-material-symbols-thumb-up-outline', label: 'Helpful' },
    { icon: 'i-material-symbols-thumb-down-outline', label: 'Not helpful' },
  ],
}

const withIconMessages = [
  {
    id: 'icon-1',
    role: 'user',
    parts: [{ type: 'text', text: 'Allocate a new runtime for the batch pipeline.' }],
  },
  {
    id: 'icon-2',
    role: 'assistant',
    parts: [{ type: 'text', text: 'Runtime arcp-rt-0042 allocated. 4 vCPUs, 8 GB RAM. Ready to accept job assignments.' }],
  },
]

const withIconUserProps = {
  side: 'right' as const,
  variant: 'soft' as const,
  icon: 'i-material-symbols-person-outline',
}

const withIconAssistantProps = {
  side: 'left' as const,
  variant: 'naked' as const,
  icon: 'i-material-symbols-smart-toy-outline',
}
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Basic conversation">
      <div class="w-full max-w-2xl rounded-lg border border-(--ui-border) bg-(--ui-bg) p-4" style="height: 280px; overflow-y: auto;">
        <UChatMessages :messages="sessionMessages" :should-scroll-to-bottom="false" :auto-scroll="false" />
      </div>
    </GallerySection>

    <GallerySection title="With icons (user & assistant)">
      <div class="w-full max-w-2xl rounded-lg border border-(--ui-border) bg-(--ui-bg) p-4" style="height: 280px; overflow-y: auto;">
        <UChatMessages
          :messages="withIconMessages"
          :user="withIconUserProps"
          :assistant="withIconAssistantProps"
          :should-scroll-to-bottom="false"
          :auto-scroll="false"
        />
      </div>
    </GallerySection>

    <GallerySection title="With message actions">
      <div class="w-full max-w-2xl rounded-lg border border-(--ui-border) bg-(--ui-bg) p-4" style="height: 240px; overflow-y: auto;">
        <UChatMessages
          :messages="withActionsMessages"
          :assistant="withActionsAssistantProps"
          :should-scroll-to-bottom="false"
          :auto-scroll="false"
        />
      </div>
    </GallerySection>

    <GallerySection title="Streaming state (submitted indicator)">
      <div class="w-full max-w-2xl rounded-lg border border-(--ui-border) bg-(--ui-bg) p-4" style="height: 200px; overflow-y: auto;">
        <UChatMessages
          :messages="streamingMessages"
          status="submitted"
          :should-scroll-to-bottom="false"
          :auto-scroll="false"
        />
      </div>
    </GallerySection>

    <GallerySection title="Compact mode">
      <div class="w-full max-w-2xl rounded-lg border border-(--ui-border) bg-(--ui-bg) p-4" style="height: 260px; overflow-y: auto;">
        <UChatMessages
          :messages="compactMessages"
          compact
          :should-scroll-to-bottom="false"
          :auto-scroll="false"
        />
      </div>
    </GallerySection>
  </div>
</template>
