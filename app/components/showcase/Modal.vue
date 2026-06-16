<script setup lang="ts">
const openBasic = ref(false)
const openScrollable = ref(false)
const openFullscreen = ref(false)
const openNonDismissible = ref(false)
const openCustom = ref(false)
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Basic">
      <UButton icon="i-material-symbols-open-in-new" @click="openBasic = true">
        Open modal
      </UButton>
      <UModal v-model:open="openBasic" title="Agent Job Details" description="Inspect the current job dispatched to the runtime.">
        <template #body>
          <div class="flex flex-col gap-3 text-sm">
            <div class="flex justify-between">
              <span class="text-[var(--ui-text-muted)]">Job ID</span>
              <span class="font-mono">job_0xA3F9</span>
            </div>
            <div class="flex justify-between">
              <span class="text-[var(--ui-text-muted)]">Agent</span>
              <span class="font-mono">agent/summariser-v2</span>
            </div>
            <div class="flex justify-between">
              <span class="text-[var(--ui-text-muted)]">Status</span>
              <UBadge color="success" variant="soft">Running</UBadge>
            </div>
          </div>
        </template>
        <template #footer="{ close }">
          <div class="flex justify-end gap-2">
            <UButton color="neutral" variant="ghost" @click="close">Close</UButton>
            <UButton color="primary" icon="i-material-symbols-stop-circle-outline" @click="close">Terminate job</UButton>
          </div>
        </template>
      </UModal>
    </GallerySection>

    <GallerySection title="Scrollable">
      <UButton icon="i-material-symbols-list-alt-outline" color="secondary" @click="openScrollable = true">
        View trace log
      </UButton>
      <UModal v-model:open="openScrollable" title="Session Trace Log" description="Full event trace for session ses_8C2D." :scrollable="true">
        <template #body>
          <div class="flex flex-col gap-2 font-mono text-xs">
            <div v-for="i in 20" :key="i" class="flex gap-3 text-[var(--ui-text-muted)]">
              <span class="shrink-0 text-[var(--ui-text-dimmed)]">{{ `2026-06-15T12:00:${String(i).padStart(2, '0')}Z` }}</span>
              <span>{{ ['AGENT_STARTED', 'LEASE_ACQUIRED', 'TOOL_CALLED', 'EVENT_EMITTED', 'SPAN_OPENED'][i % 5] }}</span>
              <span>trace_id={{ `t${i.toString(16).padStart(4, '0')}` }}</span>
            </div>
          </div>
        </template>
        <template #footer="{ close }">
          <div class="flex justify-end">
            <UButton color="neutral" variant="outline" @click="close">Dismiss</UButton>
          </div>
        </template>
      </UModal>
    </GallerySection>

    <GallerySection title="Fullscreen">
      <UButton icon="i-material-symbols-fullscreen" color="neutral" variant="outline" @click="openFullscreen = true">
        Runtime dashboard
      </UButton>
      <UModal v-model:open="openFullscreen" title="Runtime Overview" description="Live view of all registered runtimes and their agents." :fullscreen="true">
        <template #body>
          <div class="grid grid-cols-3 gap-4">
            <div v-for="rt in ['runtime-alpha', 'runtime-beta', 'runtime-gamma']" :key="rt" class="rounded-lg border border-[var(--ui-border)] p-4">
              <div class="mb-2 flex items-center gap-2">
                <UIcon name="i-material-symbols-memory-outline" class="text-[var(--ui-color-primary-500)]" />
                <span class="font-medium">{{ rt }}</span>
              </div>
              <div class="text-sm text-[var(--ui-text-muted)]">Agents: 4 active</div>
              <div class="mt-2">
                <UBadge color="success" variant="soft" size="sm">Healthy</UBadge>
              </div>
            </div>
          </div>
        </template>
        <template #footer="{ close }">
          <div class="flex justify-end">
            <UButton color="neutral" variant="ghost" @click="close">Exit fullscreen</UButton>
          </div>
        </template>
      </UModal>
    </GallerySection>

    <GallerySection title="Non-dismissible">
      <UButton icon="i-material-symbols-lock-outline" color="warning" variant="soft" @click="openNonDismissible = true">
        Confirm lease renewal
      </UButton>
      <UModal
        v-model:open="openNonDismissible"
        title="Renew Lease"
        description="This action will extend the lease for 60 seconds. You must confirm to proceed."
        :dismissible="false"
        :close="false"
      >
        <template #body>
          <UAlert
            color="warning"
            variant="soft"
            title="Cannot close by clicking outside"
            description="Use the buttons below to confirm or cancel this operation."
            icon="i-material-symbols-warning-outline"
          />
        </template>
        <template #footer="{ close }">
          <div class="flex justify-end gap-2">
            <UButton color="neutral" variant="ghost" @click="close">Cancel</UButton>
            <UButton color="warning" icon="i-material-symbols-timer-outline" @click="close">Renew lease</UButton>
          </div>
        </template>
      </UModal>
    </GallerySection>

    <GallerySection title="Custom content slot">
      <UButton icon="i-material-symbols-smart-toy-outline" color="info" variant="soft" @click="openCustom = true">
        Spawn agent
      </UButton>
      <UModal v-model:open="openCustom">
        <template #content="{ close }">
          <div class="flex flex-col gap-4 p-6">
            <div class="flex items-center gap-3">
              <UIcon name="i-material-symbols-smart-toy-outline" class="text-2xl text-[var(--ui-color-info-500)]" />
              <div>
                <div class="font-semibold">Spawn New Agent</div>
                <div class="text-sm text-[var(--ui-text-muted)]">Configure and launch an agent in the selected runtime.</div>
              </div>
            </div>
            <UFormField label="Agent name">
              <UInput placeholder="e.g. summariser-v3" icon="i-material-symbols-label-outline" class="w-full" />
            </UFormField>
            <UFormField label="Runtime">
              <USelect
                :items="['runtime-alpha', 'runtime-beta', 'runtime-gamma']"
                placeholder="Select runtime"
                class="w-full"
              />
            </UFormField>
            <div class="flex justify-end gap-2 pt-2">
              <UButton color="neutral" variant="ghost" @click="close">Cancel</UButton>
              <UButton color="info" icon="i-material-symbols-rocket-launch-outline" @click="close">Spawn agent</UButton>
            </div>
          </div>
        </template>
      </UModal>
    </GallerySection>
  </div>
</template>
