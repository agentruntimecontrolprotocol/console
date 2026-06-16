<script setup lang="ts">
import type { TreeItem } from '@nuxt/ui'

const colors = ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'] as const
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const

const runtimeTree: TreeItem[] = [
  {
    label: 'arcp-cluster-prod',
    icon: 'i-material-symbols-hub-outline',
    defaultExpanded: true,
    children: [
      {
        label: 'Agents',
        icon: 'i-material-symbols-smart-toy-outline',
        defaultExpanded: true,
        children: [
          { label: 'agent-ingestion-v2', icon: 'i-material-symbols-download-outline' },
          { label: 'agent-processor-v3', icon: 'i-material-symbols-settings-outline' },
          { label: 'agent-notifier', icon: 'i-material-symbols-notifications-outline' },
        ],
      },
      {
        label: 'Sessions',
        icon: 'i-material-symbols-folder-open-outline',
        defaultExpanded: true,
        children: [
          { label: 'sess-9f2a1c', icon: 'i-material-symbols-token-outline' },
          { label: 'sess-3b8e7d', icon: 'i-material-symbols-token-outline' },
        ],
      },
      {
        label: 'Jobs',
        icon: 'i-material-symbols-work-outline',
        children: [
          { label: 'job-transform-0041', icon: 'i-material-symbols-sync-outline' },
          { label: 'job-export-0099', icon: 'i-material-symbols-upload-outline', disabled: true },
        ],
      },
    ],
  },
]

const traceTree: TreeItem[] = [
  {
    label: 'trace-d4f8a1b2',
    icon: 'i-material-symbols-account-tree-outline',
    defaultExpanded: true,
    children: [
      {
        label: 'runtime.session.start',
        icon: 'i-material-symbols-play-circle-outline',
        trailingIcon: 'i-material-symbols-check-circle-outline',
      },
      {
        label: 'agent.lease.acquire',
        icon: 'i-material-symbols-lock-outline',
        trailingIcon: 'i-material-symbols-check-circle-outline',
      },
      {
        label: 'job.execute',
        icon: 'i-material-symbols-rocket-launch-outline',
        defaultExpanded: true,
        children: [
          {
            label: 'job.step.fetch',
            icon: 'i-material-symbols-cloud-download-outline',
            trailingIcon: 'i-material-symbols-check-circle-outline',
          },
          {
            label: 'job.step.transform',
            icon: 'i-material-symbols-transform-outline',
            trailingIcon: 'i-material-symbols-error-outline',
          },
        ],
      },
      {
        label: 'runtime.session.end',
        icon: 'i-material-symbols-stop-circle-outline',
        trailingIcon: 'i-material-symbols-check-circle-outline',
      },
    ],
  },
]

const selected = ref<TreeItem | null>(null)
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Runtime Hierarchy">
      <div class="w-full max-w-sm rounded-lg border border-(--ui-border) p-3">
        <UTree :items="runtimeTree" color="primary" v-model="selected" />
      </div>
    </GallerySection>

    <GallerySection title="Trace Span Tree">
      <div class="w-full max-w-sm rounded-lg border border-(--ui-border) p-3">
        <UTree :items="traceTree" color="info" />
      </div>
    </GallerySection>

    <GallerySection title="Colors">
      <div class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        <div
          v-for="c in colors"
          :key="c"
          class="rounded-lg border border-(--ui-border) p-3"
        >
          <p class="mb-2 text-xs font-semibold text-(--ui-text-muted) capitalize">{{ c }}</p>
          <UTree
            :color="c"
            :items="[
              {
                label: 'runtime',
                icon: 'i-material-symbols-hub-outline',
                defaultExpanded: true,
                children: [
                  { label: 'agent-a', icon: 'i-material-symbols-smart-toy-outline' },
                  { label: 'agent-b', icon: 'i-material-symbols-smart-toy-outline' },
                ],
              },
            ]"
          />
        </div>
      </div>
    </GallerySection>

    <GallerySection title="Sizes">
      <div class="flex flex-wrap gap-6">
        <div v-for="s in sizes" :key="s" class="rounded-lg border border-(--ui-border) p-3">
          <p class="mb-2 text-xs font-semibold text-(--ui-text-muted) uppercase">{{ s }}</p>
          <UTree
            :size="s"
            :items="[
              {
                label: 'cluster',
                icon: 'i-material-symbols-hub-outline',
                defaultExpanded: true,
                children: [
                  { label: 'job-001', icon: 'i-material-symbols-work-outline' },
                  { label: 'job-002', icon: 'i-material-symbols-work-outline' },
                ],
              },
            ]"
          />
        </div>
      </div>
    </GallerySection>

    <GallerySection title="States">
      <div class="flex flex-wrap gap-6">
        <div class="rounded-lg border border-(--ui-border) p-3">
          <p class="mb-2 text-xs font-semibold text-(--ui-text-muted)">Disabled item</p>
          <UTree
            :items="[
              { label: 'active-lease', icon: 'i-material-symbols-lock-outline' },
              { label: 'expired-lease', icon: 'i-material-symbols-lock-open-outline', disabled: true },
              { label: 'pending-lease', icon: 'i-material-symbols-lock-clock-outline' },
            ]"
          />
        </div>

        <div class="rounded-lg border border-(--ui-border) p-3">
          <p class="mb-2 text-xs font-semibold text-(--ui-text-muted)">Custom icons</p>
          <UTree
            collapsed-icon="i-material-symbols-folder-outline"
            expanded-icon="i-material-symbols-folder-open-outline"
            trailing-icon="i-material-symbols-chevron-right"
            :items="[
              {
                label: 'events',
                defaultExpanded: true,
                children: [
                  { label: 'session.created' },
                  { label: 'session.expired' },
                ],
              },
              {
                label: 'traces',
                children: [
                  { label: 'trace-a1b2' },
                ],
              },
            ]"
          />
        </div>

        <div class="rounded-lg border border-(--ui-border) p-3">
          <p class="mb-2 text-xs font-semibold text-(--ui-text-muted)">Multiple selection</p>
          <UTree
            multiple
            color="success"
            :items="[
              { label: 'agent-alpha', icon: 'i-material-symbols-smart-toy-outline' },
              { label: 'agent-beta', icon: 'i-material-symbols-smart-toy-outline' },
              { label: 'agent-gamma', icon: 'i-material-symbols-smart-toy-outline' },
            ]"
          />
        </div>
      </div>
    </GallerySection>

    <GallerySection title="Selected value">
      <div class="flex gap-6 items-start flex-wrap">
        <div class="rounded-lg border border-(--ui-border) p-3 w-56">
          <UTree :items="runtimeTree" v-model="selected" color="primary" />
        </div>
        <div class="rounded-lg border border-(--ui-border) bg-(--ui-bg-elevated) p-3 min-w-48">
          <p class="mb-1 text-xs font-semibold text-(--ui-text-muted)">Selected node</p>
          <p v-if="selected" class="text-sm font-mono text-(--ui-text)">{{ selected.label }}</p>
          <p v-else class="text-sm text-(--ui-text-dimmed) italic">none</p>
        </div>
      </div>
    </GallerySection>
  </div>
</template>
