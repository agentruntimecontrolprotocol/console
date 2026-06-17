<script setup lang="ts">
const props = defineProps<{ defaultAgent?: string; agentOptions?: string[] }>()
const emit = defineEmits<{ submitted: [jobId: string] }>()

const { submit, agents: runtimeAgents } = useArcpJobs()

// Dev runtime's model alias — the lease is advisory here (no provisioner).
const MODEL = 'tier-local'

const agentOptions = computed(() => {
  if (props.agentOptions?.length) return props.agentOptions
  const names = runtimeAgents.value.map((a) => a.name)
  return names.length ? names : ['chat', 'flaky']
})
const agent = ref(props.defaultAgent ?? agentOptions.value[0] ?? 'chat')

// Two ways to supply input:
//   prompt — the friendly chat path; builds `{ prompt, maxTokens }`.
//   json   — a raw JSON object, for specialist agents whose required input
//            schema the console can't know (§6.2 advertises only names/versions,
//            never an input schema), so `{}` would be rejected.
type InputMode = 'prompt' | 'json'
const mode = ref<InputMode>('prompt')

const prompt = ref('Summarize the ARCP handshake in two sentences.')
const jsonText = ref('{\n  \n}')

// Default the input mode per agent: chat-style agents start in prompt mode,
// everything else in JSON mode. The user can still switch either way.
watch(
  agent,
  (name) => {
    mode.value = name === 'chat' ? 'prompt' : 'json'
  },
  { immediate: true },
)

// Live-validate the JSON editor so we never submit malformed input. The runtime
// still owns schema validation — this only guarantees a well-formed JSON object.
const jsonError = computed<string | null>(() => {
  if (mode.value !== 'json') return null
  let parsed: unknown
  try {
    parsed = JSON.parse(jsonText.value)
  } catch (err) {
    return err instanceof Error ? err.message : 'Invalid JSON'
  }
  if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return 'Input must be a JSON object.'
  }
  return null
})

const agentHelp = computed(() => {
  if (agent.value === 'chat') return 'chat streams a tier-local completion.'
  if (agent.value === 'flaky') return 'flaky always fails (demo). Sends whatever input you provide.'
  return 'Specialist agent — provide its required input as JSON below.'
})

const pending = ref(false)
const error = ref<string | null>(null)

const canSubmit = computed(() => {
  if (pending.value) return false
  return mode.value === 'prompt' ? prompt.value.trim().length > 0 : jsonError.value === null
})

function buildInput(): Record<string, unknown> {
  if (mode.value === 'prompt') return { prompt: prompt.value, maxTokens: 1024 }
  return JSON.parse(jsonText.value) as Record<string, unknown>
}

async function onSubmit(): Promise<void> {
  if (!canSubmit.value) return
  pending.value = true
  error.value = null
  try {
    const handle = await submit({
      agent: agent.value,
      input: buildInput(),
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
    <UFormField label="Agent" :help="agentHelp">
      <USelect v-model="agent" :items="agentOptions" class="w-full" />
    </UFormField>

    <div class="flex flex-col gap-2">
      <div class="flex items-center justify-between">
        <span class="text-sm font-medium">Input</span>
        <div class="flex gap-1.5">
          <button
            v-for="m in (['prompt', 'json'] as const)"
            :key="m"
            type="button"
            :class="[
              'rounded-md border px-2.5 py-1 font-mono text-xs capitalize transition-colors',
              mode === m
                ? 'border-default bg-elevated text-default'
                : 'border-default/60 text-muted hover:text-default',
            ]"
            @click="mode = m"
          >
            {{ m }}
          </button>
        </div>
      </div>

      <UTextarea
        v-if="mode === 'prompt'"
        v-model="prompt"
        :rows="5"
        autoresize
        class="w-full"
        placeholder="Ask the agent…"
      />

      <template v-else>
        <UTextarea
          v-model="jsonText"
          :rows="7"
          class="w-full font-mono text-xs"
          spellcheck="false"
          placeholder='{ "field": "value" }'
        />
        <p v-if="jsonError" class="font-mono text-xs text-error">{{ jsonError }}</p>
        <p v-else class="text-xs leading-relaxed text-muted">
          Sent verbatim as the job <span class="font-mono">input</span>. Provide the fields this
          agent requires — the console can't infer specialist schemas (§6.2 advertises names and
          versions only).
        </p>
      </template>
    </div>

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
        :disabled="!canSubmit"
        icon="i-material-symbols-send-outline"
        label="Submit job"
      />
    </div>
  </form>
</template>
