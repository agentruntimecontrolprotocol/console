<script setup lang="ts">
const variants = ['inline', 'card'] as const
const chevronPositions = ['leading', 'trailing'] as const

const openStates = ref<Record<string, boolean>>({})
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Variants">
      <div class="flex w-full max-w-lg flex-col gap-4">
        <UChatTool
          v-for="v in variants"
          :key="v"
          :variant="v"
          icon="i-material-symbols-search-outline"
          text="search_knowledge_base"
          suffix="query: &quot;agent lease renewal&quot;"
          :default-open="true"
        >
          <template #default>
            <span>Found 3 documents matching the query. Top result: ARCP Lease Renewal Protocol v2.1, relevance score 0.97.</span>
          </template>
        </UChatTool>
      </div>
    </GallerySection>

    <GallerySection title="Chevron position">
      <div class="flex w-full max-w-lg flex-col gap-4">
        <UChatTool
          v-for="pos in chevronPositions"
          :key="pos"
          :chevron="pos"
          variant="card"
          icon="i-material-symbols-code-outline"
          :text="`chevron: ${pos}`"
          suffix="run_shell_command"
          :default-open="false"
        >
          <template #default>
            <span>stdout: session_id=sess-88f2 status=active lease_ttl=120s</span>
          </template>
        </UChatTool>
      </div>
    </GallerySection>

    <GallerySection title="Loading state">
      <div class="flex w-full max-w-lg flex-col gap-4">
        <UChatTool
          loading
          icon="i-material-symbols-database-outline"
          text="query_trace_store"
          suffix="trace_id: trc-4a9f"
          variant="inline"
        />
        <UChatTool
          loading
          variant="card"
          icon="i-material-symbols-memory-outline"
          text="allocate_runtime_resources"
          suffix="cores: 4, mem: 8 GiB"
        />
      </div>
    </GallerySection>

    <GallerySection title="Streaming state">
      <div class="flex w-full max-w-lg flex-col gap-4">
        <UChatTool
          streaming
          variant="inline"
          icon="i-material-symbols-stream-outline"
          text="stream_agent_events"
          suffix="session: sess-c71a"
        >
          <template #default>
            <span>event: job.started job_id=job-99b3 agent=scheduler-v3 ...</span>
          </template>
        </UChatTool>
      </div>
    </GallerySection>

    <GallerySection title="Realistic usage">
      <div class="flex w-full max-w-lg flex-col gap-4">
        <UChatTool
          variant="card"
          icon="i-material-symbols-rocket-launch-outline"
          text="dispatch_job"
          suffix="agent: image-processor-v2"
          :default-open="true"
        >
          <template #default>
            <span>{{ `{\n  "job_id": "job-1f3b",\n  "status": "accepted",\n  "lease_ttl": 300,\n  "runtime": "wasm-v8",\n  "queued_at": "2026-06-15T10:42:00Z"\n}` }}</span>
          </template>
        </UChatTool>

        <UChatTool
          variant="card"
          icon="i-material-symbols-check-circle-outline"
          text="get_job_status"
          suffix="job_id: job-1f3b"
          :default-open="true"
        >
          <template #default>
            <span>{{ `{\n  "status": "completed",\n  "exit_code": 0,\n  "duration_ms": 1842,\n  "output_bytes": 204800\n}` }}</span>
          </template>
        </UChatTool>

        <UChatTool
          variant="card"
          icon="i-material-symbols-warning-outline"
          text="renew_lease"
          suffix="job_id: job-7c2e"
          :default-open="false"
        >
          <template #default>
            <span>Lease renewed. New expiry: 2026-06-15T10:52:00Z (TTL +300s).</span>
          </template>
        </UChatTool>
      </div>
    </GallerySection>

    <GallerySection title="Disabled">
      <div class="flex w-full max-w-lg flex-col gap-4">
        <UChatTool
          disabled
          variant="card"
          icon="i-material-symbols-block-outline"
          text="terminate_session"
          suffix="sess-d80f"
        >
          <template #default>
            <span>Session termination is disabled while the job lease is active.</span>
          </template>
        </UChatTool>
      </div>
    </GallerySection>
  </div>
</template>
