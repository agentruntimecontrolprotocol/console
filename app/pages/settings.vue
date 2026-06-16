<script setup lang="ts">
const {
  status,
  error,
  runtime,
  features,
  serverUrl,
  token,
  isOverridden,
  connect,
  reconnect,
  resetConfig,
} = useArcpJobs()
const colorMode = useColorMode()

const urlInput = ref('')
const tokenInput = ref('')
const showToken = ref(false)
const saving = ref(false)
const saved = ref(false)

onMounted(async () => {
  urlInput.value = serverUrl.value
  tokenInput.value = token.value
  try {
    await connect()
  } catch {
    // surfaced via status/error
  }
})

const dirty = computed(
  () => urlInput.value.trim() !== serverUrl.value || tokenInput.value.trim() !== token.value,
)

async function save(): Promise<void> {
  saving.value = true
  saved.value = false
  try {
    await reconnect(urlInput.value, tokenInput.value)
    saved.value = true
    setTimeout(() => (saved.value = false), 2000)
  } catch {
    // surfaced via status/error
  } finally {
    saving.value = false
  }
}

async function reset(): Promise<void> {
  saving.value = true
  try {
    await resetConfig()
    urlInput.value = serverUrl.value
    tokenInput.value = token.value
  } catch {
    // surfaced via status/error
  } finally {
    saving.value = false
  }
}

const theme = computed({
  get: () => colorMode.preference,
  set: (v: string) => {
    colorMode.preference = v
  },
})

const statusMeta = computed(() => {
  switch (status.value) {
    case 'connected':
      return { dot: 'bg-success', label: 'connected' }
    case 'connecting':
      return { dot: 'bg-warning animate-pulse', label: 'connecting…' }
    case 'error':
      return { dot: 'bg-error', label: 'disconnected' }
    default:
      return { dot: 'bg-muted', label: 'idle' }
  }
})
</script>

<template>
  <div class="mx-auto flex max-w-3xl flex-col gap-6">
    <div>
      <h1 class="text-2xl font-semibold tracking-tight">Settings</h1>
      <p class="mt-1 text-sm text-muted">Configure the console's connection to an ARCP server.</p>
    </div>

    <!-- Connection -->
    <UCard>
      <template #header>
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <UIcon name="i-material-symbols-cable" class="size-5 text-primary" />
            <h2 class="font-medium">Connection</h2>
          </div>
          <ClientOnly>
            <span class="flex items-center gap-2 text-sm text-muted">
              <span :class="['inline-block size-2 rounded-full', statusMeta.dot]" />
              {{ statusMeta.label }}
              <span v-if="status === 'connected' && runtime" class="font-mono text-highlighted">
                · {{ runtime.name }}@{{ runtime.version }}
              </span>
            </span>
          </ClientOnly>
        </div>
      </template>

      <ClientOnly>
        <div class="flex flex-col gap-4">
          <UFormField
            label="Server URL"
            help="The ARCP server to connect to. http(s):// is mapped to ws(s):// automatically."
          >
            <UInput
              v-model="urlInput"
              placeholder="http://localhost:7893"
              icon="i-material-symbols-dns-outline"
              class="w-full font-mono"
            />
          </UFormField>

          <UFormField
            label="Bearer token"
            help="Sent on connect. Leave empty for an unauthenticated server."
          >
            <UInput
              v-model="tokenInput"
              :type="showToken ? 'text' : 'password'"
              placeholder="dev-token"
              icon="i-material-symbols-key-outline"
              class="w-full font-mono"
            >
              <template #trailing>
                <UButton
                  :icon="
                    showToken
                      ? 'i-material-symbols-visibility-off-outline'
                      : 'i-material-symbols-visibility-outline'
                  "
                  color="neutral"
                  variant="link"
                  size="xs"
                  :aria-label="showToken ? 'Hide token' : 'Show token'"
                  @click="showToken = !showToken"
                />
              </template>
            </UInput>
          </UFormField>

          <UAlert
            v-if="status === 'error'"
            color="error"
            variant="soft"
            icon="i-material-symbols-cloud-off-outline"
            :title="`Couldn't connect: ${error ?? 'connection failed'}`"
          />

          <div class="flex items-center gap-2">
            <UButton
              :loading="saving"
              :disabled="!dirty && !saved"
              :icon="saved ? 'i-material-symbols-check' : 'i-material-symbols-sync'"
              :label="saved ? 'Reconnected' : 'Save & reconnect'"
              @click="save"
            />
            <UButton
              v-if="isOverridden"
              color="neutral"
              variant="ghost"
              icon="i-material-symbols-settings-backup-restore"
              label="Reset to default"
              :disabled="saving"
              @click="reset"
            />
            <span v-if="isOverridden" class="ml-auto font-mono text-xs text-dimmed">
              overriding build default
            </span>
          </div>
        </div>

        <template #fallback>
          <USkeleton class="h-40 w-full" />
        </template>
      </ClientOnly>

      <template v-if="features.length" #footer>
        <ClientOnly>
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="mr-1 text-xs text-muted">Negotiated:</span>
            <UBadge
              v-for="f in features"
              :key="f"
              color="neutral"
              variant="outline"
              size="sm"
              class="font-mono"
              >{{ f }}</UBadge
            >
          </div>
        </ClientOnly>
      </template>
    </UCard>

    <!-- Appearance -->
    <UCard>
      <template #header>
        <div class="flex items-center gap-2">
          <UIcon name="i-material-symbols-palette-outline" class="size-5 text-primary" />
          <h2 class="font-medium">Appearance</h2>
        </div>
      </template>
      <ClientOnly>
        <UFormField label="Theme">
          <USelect v-model="theme" :items="['system', 'light', 'dark']" class="w-48 capitalize" />
        </UFormField>
        <template #fallback>
          <USkeleton class="h-10 w-48" />
        </template>
      </ClientOnly>
    </UCard>

    <!-- About -->
    <UCard>
      <template #header>
        <div class="flex items-center gap-2">
          <UIcon name="i-material-symbols-info-outline" class="size-5 text-primary" />
          <h2 class="font-medium">About</h2>
        </div>
      </template>
      <dl class="grid gap-3 text-sm sm:grid-cols-2">
        <div>
          <dt class="text-muted">SDK</dt>
          <dd class="font-mono">@agentruntimecontrolprotocol/sdk</dd>
        </div>
        <div>
          <dt class="text-muted">Protocol</dt>
          <dd class="font-mono">ARCP v1.1</dd>
        </div>
        <div class="sm:col-span-2">
          <dt class="text-muted">Project</dt>
          <dd>
            <ULink
              to="https://github.com/agentruntimecontrolprotocol"
              target="_blank"
              class="text-primary"
              >github.com/agentruntimecontrolprotocol</ULink
            >
          </dd>
        </div>
      </dl>
    </UCard>
  </div>
</template>
