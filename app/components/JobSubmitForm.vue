<script setup lang="ts">
const emit = defineEmits<{ submitted: [jobId: string] }>()

const { submit } = useArcpJobs()

// Dev runtime's model alias — the lease is advisory here (no provisioner).
const MODEL = 'tier-local'

const agentOptions = ['chat', 'flaky']
const agent = ref('chat')
const prompt = ref('Summarize the ARCP handshake in two sentences.')
const pending = ref(false)
const error = ref<string | null>(null)

async function onSubmit(): Promise<void> {
  pending.value = true
  error.value = null
  try {
    const handle = await submit({
      agent: agent.value,
      input: agent.value === 'chat' ? { prompt: prompt.value, maxTokens: 1024 } : {},
      lease: { 'model.use': [MODEL], 'cost.budget': ['USD:0.10'] },
    })
    emit('submitted', handle.jobId)
  } catch (err) {
    error.value = err instanceof Error ? err.message : String(err)
  } finally {
    pending.value = false
  }
}
</script>

<template>
  <form class="flex flex-col gap-4" @submit.prevent="onSubmit">
    <UFormField label="Agent" help="chat streams a tier-local completion · flaky always fails (demo)">
      <USelect v-model="agent" :items="agentOptions" class="w-full" />
    </UFormField>

    <UFormField v-if="agent === 'chat'" label="Prompt">
      <UTextarea v-model="prompt" :rows="5" autoresize class="w-full" placeholder="Ask the agent…" />
    </UFormField>

    <UAlert
      v-if="error"
      color="error"
      variant="soft"
      icon="i-material-symbols-error-outline"
      :title="error"
    />

    <div class="flex justify-end gap-2">
      <UButton
        type="submit"
        :loading="pending"
        icon="i-material-symbols-send-outline"
        label="Submit job"
      />
    </div>
  </form>
</template>
