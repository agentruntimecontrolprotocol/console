<script setup lang="ts">
const openBasic = ref(false)
const openDisabled = ref(false)
const openAgent = ref(false)
const openTrace = ref(false)
const openJob = ref(false)
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Basic toggle">
      <UCollapsible v-model:open="openBasic" class="w-full max-w-sm">
        <template #default="{ open }">
          <UButton
            variant="outline"
            color="neutral"
            trailing-icon="i-material-symbols-keyboard-arrow-down"
            :ui="{ trailingIcon: open ? 'rotate-180 transition-transform' : 'transition-transform' }"
            block
          >
            Runtime details
          </UButton>
        </template>
        <template #content>
          <div class="mt-2 rounded-lg border border-(--ui-border) bg-(--ui-bg-muted) p-4 text-sm text-(--ui-text-muted)">
            <p>Runtime: <span class="font-mono text-(--ui-text)">arcp-runtime-v2</span></p>
            <p>Region: <span class="font-mono text-(--ui-text)">us-east-1</span></p>
            <p>Uptime: <span class="font-mono text-(--ui-text)">14d 6h 22m</span></p>
          </div>
        </template>
      </UCollapsible>
    </GallerySection>

    <GallerySection title="Default open">
      <UCollapsible :default-open="true" class="w-full max-w-sm">
        <template #default="{ open }">
          <UButton
            variant="soft"
            color="primary"
            icon="i-material-symbols-smart-toy-outline"
            trailing-icon="i-material-symbols-keyboard-arrow-down"
            :ui="{ trailingIcon: open ? 'rotate-180 transition-transform' : 'transition-transform' }"
            block
          >
            Active agents
          </UButton>
        </template>
        <template #content>
          <ul class="mt-2 space-y-1 rounded-lg border border-(--ui-border) p-3 text-sm">
            <li class="flex items-center gap-2">
              <UIcon name="i-material-symbols-circle" class="text-success-500 size-2" />
              agent-7f3a · session #4821
            </li>
            <li class="flex items-center gap-2">
              <UIcon name="i-material-symbols-circle" class="text-success-500 size-2" />
              agent-2b9c · session #4819
            </li>
            <li class="flex items-center gap-2">
              <UIcon name="i-material-symbols-circle" class="text-warning-500 size-2" />
              agent-d10e · lease expiring
            </li>
          </ul>
        </template>
      </UCollapsible>
    </GallerySection>

    <GallerySection title="Disabled">
      <UCollapsible v-model:open="openDisabled" disabled class="w-full max-w-sm">
        <template #default>
          <UButton variant="outline" color="neutral" disabled block>
            Restricted trace log
          </UButton>
        </template>
        <template #content>
          <p class="mt-2 text-sm">You should not see this.</p>
        </template>
      </UCollapsible>
    </GallerySection>

    <GallerySection title="Realistic usage — Job trace">
      <UCollapsible v-model:open="openTrace" class="w-full max-w-lg">
        <template #default="{ open }">
          <div
            class="flex cursor-pointer items-center justify-between rounded-lg border border-(--ui-border) bg-(--ui-bg) px-4 py-3 hover:bg-(--ui-bg-elevated) transition-colors"
          >
            <div class="flex items-center gap-3">
              <UIcon name="i-material-symbols-account-tree-outline" class="text-info-500 size-5" />
              <div>
                <p class="text-sm font-medium">job-8a2f1d3c</p>
                <p class="text-xs text-(--ui-text-muted)">Trace · 42 spans · 1.2 s</p>
              </div>
            </div>
            <UIcon
              name="i-material-symbols-keyboard-arrow-down"
              :class="['size-4 text-(--ui-text-muted) transition-transform', open ? 'rotate-180' : '']"
            />
          </div>
        </template>
        <template #content>
          <div class="mt-1 rounded-lg border border-(--ui-border) bg-(--ui-bg-muted) p-4 font-mono text-xs space-y-1 text-(--ui-text-muted)">
            <p><span class="text-success-500">✓</span> [0ms]   dispatch · agent-7f3a</p>
            <p><span class="text-success-500">✓</span> [12ms]  plan · 3 subtasks queued</p>
            <p><span class="text-success-500">✓</span> [88ms]  tool_call · fetch_context</p>
            <p><span class="text-success-500">✓</span> [340ms] tool_call · run_query</p>
            <p><span class="text-success-500">✓</span> [1.2s]  finalize · output written</p>
          </div>
        </template>
      </UCollapsible>
    </GallerySection>

    <GallerySection title="Stacked — multiple collapsibles">
      <div class="w-full max-w-sm flex flex-col gap-2">
        <UCollapsible v-model:open="openJob" class="w-full">
          <template #default="{ open }">
            <UButton
              variant="soft"
              color="success"
              icon="i-material-symbols-check-circle-outline"
              trailing-icon="i-material-symbols-keyboard-arrow-down"
              :ui="{ trailingIcon: open ? 'rotate-180 transition-transform' : 'transition-transform' }"
              block
            >
              Completed jobs (3)
            </UButton>
          </template>
          <template #content>
            <ul class="mt-1 divide-y divide-(--ui-border) rounded-lg border border-(--ui-border) text-sm">
              <li class="px-3 py-2 font-mono text-xs">job-001 · 0.4 s</li>
              <li class="px-3 py-2 font-mono text-xs">job-002 · 1.1 s</li>
              <li class="px-3 py-2 font-mono text-xs">job-003 · 2.7 s</li>
            </ul>
          </template>
        </UCollapsible>

        <UCollapsible v-model:open="openAgent" class="w-full">
          <template #default="{ open }">
            <UButton
              variant="soft"
              color="error"
              icon="i-material-symbols-error-outline"
              trailing-icon="i-material-symbols-keyboard-arrow-down"
              :ui="{ trailingIcon: open ? 'rotate-180 transition-transform' : 'transition-transform' }"
              block
            >
              Failed events (1)
            </UButton>
          </template>
          <template #content>
            <div class="mt-1 rounded-lg border border-error-200 bg-error-50 dark:bg-error-950 dark:border-error-800 px-3 py-2 text-xs font-mono text-(--ui-text-muted)">
              event-99f · lease_expired · agent-d10e
            </div>
          </template>
        </UCollapsible>
      </div>
    </GallerySection>
  </div>
</template>
