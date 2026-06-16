<script setup lang="ts">
import { ref } from 'vue'

const isStreaming = ref(false)
const streamingText = ref('')

let streamInterval: ReturnType<typeof setInterval> | null = null

const fullText = `Analyzing the job graph for cycle detection...
→ Session abc-123 has 4 active agents.
→ Agent "planner" dispatched 3 sub-tasks to the runtime queue.
→ Lease TTL is 30 s; checking renewal eligibility.
→ No circular dependencies detected in the task DAG.
→ Selecting optimal executor node based on resource headroom.
Conclusion: safe to proceed with parallel dispatch.`

function startStreaming() {
  if (streamInterval) return
  isStreaming.value = true
  streamingText.value = ''
  let i = 0
  streamInterval = setInterval(() => {
    if (i < fullText.length) {
      streamingText.value += fullText[i++]
    } else {
      stopStreaming()
    }
  }, 18)
}

function stopStreaming() {
  if (streamInterval) {
    clearInterval(streamInterval)
    streamInterval = null
  }
  isStreaming.value = false
}
</script>

<template>
  <div class="flex flex-col gap-8">

    <GallerySection title="Default (collapsed, with duration)">
      <div class="w-full max-w-xl">
        <UChatReasoning
          :duration="12"
          text="Evaluated 6 candidate executor nodes. Discarded 2 due to insufficient memory headroom. Selected node-eu-03 based on lowest p99 latency over the last 5 minutes."
        />
      </div>
    </GallerySection>

    <GallerySection title="Default open">
      <div class="w-full max-w-xl">
        <UChatReasoning
          :default-open="true"
          :duration="4"
          text="Session token validated. Lease granted for 60 s. Runtime accepted the job and enqueued it on the primary worker pool."
        />
      </div>
    </GallerySection>

    <GallerySection title="With icon">
      <div class="w-full max-w-xl flex flex-col gap-3">
        <UChatReasoning
          icon="i-material-symbols-cognition-outline"
          :duration="8"
          text="Cross-referencing agent capability manifest against the requested tool surface. All required handlers are registered. Proceeding to bind."
        />
        <UChatReasoning
          icon="i-material-symbols-schema-outline"
          chevron="leading"
          :duration="3"
          text="Trace graph built. 14 spans across 3 agents, no orphaned spans detected."
        />
      </div>
    </GallerySection>

    <GallerySection title="Chevron positions">
      <div class="w-full max-w-xl flex flex-col gap-3">
        <UChatReasoning
          chevron="trailing"
          :duration="5"
          text="Trailing chevron (default). Runtime lease renewed successfully."
        />
        <UChatReasoning
          chevron="leading"
          :duration="5"
          text="Leading chevron. Event bus acknowledged job completion signal."
        />
      </div>
    </GallerySection>

    <GallerySection title="Live streaming demo">
      <div class="w-full max-w-xl flex flex-col gap-4">
        <div class="flex gap-2">
          <UButton
            icon="i-material-symbols-play-arrow-outline"
            color="primary"
            :disabled="isStreaming"
            @click="startStreaming"
          >
            Start reasoning
          </UButton>
          <UButton
            icon="i-material-symbols-stop-circle-outline"
            color="error"
            variant="soft"
            :disabled="!isStreaming"
            @click="stopStreaming"
          >
            Stop
          </UButton>
        </div>
        <UChatReasoning
          :streaming="isStreaming"
          :text="streamingText"
          icon="i-material-symbols-cognition-outline"
          :auto-close-delay="800"
        />
      </div>
    </GallerySection>

    <GallerySection title="No auto-close (autoCloseDelay=0)">
      <div class="w-full max-w-xl">
        <UChatReasoning
          :duration="21"
          :auto-close-delay="0"
          :default-open="true"
          text="Persistent reasoning panel. Auto-close is disabled — the block stays expanded after streaming ends. Useful for audit or trace inspection flows."
        />
      </div>
    </GallerySection>

    <GallerySection title="Custom slot content">
      <div class="w-full max-w-xl">
        <UChatReasoning :duration="7" :default-open="true">
          <template #default>
            <div class="flex flex-col gap-2 text-sm">
              <div class="flex items-center gap-2">
                <UIcon name="i-material-symbols-check-circle-outline" class="text-success-500" />
                <span>Agent <code>planner-01</code> dispatched 3 sub-tasks</span>
              </div>
              <div class="flex items-center gap-2">
                <UIcon name="i-material-symbols-check-circle-outline" class="text-success-500" />
                <span>Lease renewed — TTL reset to 60 s</span>
              </div>
              <div class="flex items-center gap-2">
                <UIcon name="i-material-symbols-warning-outline" class="text-warning-500" />
                <span>Worker node-us-01 approaching memory limit (88 %)</span>
              </div>
            </div>
          </template>
        </UChatReasoning>
      </div>
    </GallerySection>

  </div>
</template>
