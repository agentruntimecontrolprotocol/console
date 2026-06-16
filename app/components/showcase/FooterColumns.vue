<script setup lang="ts">
const docsColumns = [
  {
    label: 'Protocol',
    children: [
      { label: 'Overview', icon: 'i-material-symbols-overview-outline', to: '#' },
      { label: 'Specification', icon: 'i-material-symbols-description-outline', to: '#' },
      { label: 'Changelog', icon: 'i-material-symbols-history-outline', to: '#' },
    ],
  },
  {
    label: 'Runtime',
    children: [
      { label: 'Jobs', icon: 'i-material-symbols-work-outline', to: '#' },
      { label: 'Sessions', icon: 'i-material-symbols-supervisor-account-outline', to: '#' },
      { label: 'Leases', icon: 'i-material-symbols-timer-outline', to: '#' },
      { label: 'Events', icon: 'i-material-symbols-notifications-outline', to: '#' },
    ],
  },
  {
    label: 'Agents',
    children: [
      { label: 'Agent SDK', icon: 'i-material-symbols-smart-toy-outline', to: '#' },
      { label: 'Traces', icon: 'i-material-symbols-account-tree-outline', to: '#' },
      { label: 'Metrics', icon: 'i-material-symbols-monitoring-outline', to: '#' },
    ],
  },
]

const communityColumns = [
  {
    label: 'Community',
    children: [
      { label: 'GitHub', to: 'https://github.com', target: '_blank', icon: 'i-material-symbols-code-outline' },
      { label: 'Discord', to: 'https://discord.com', target: '_blank', icon: 'i-material-symbols-forum-outline' },
      { label: 'X / Twitter', to: 'https://x.com', target: '_blank', icon: 'i-material-symbols-share-outline' },
    ],
  },
  {
    label: 'Resources',
    children: [
      { label: 'Blog', to: '#', icon: 'i-material-symbols-article-outline' },
      { label: 'Roadmap', to: '#', icon: 'i-material-symbols-map-outline' },
      { label: 'Status', to: '#', icon: 'i-material-symbols-signal-cellular-alt-outline' },
    ],
  },
]

const minimalColumns = [
  {
    label: 'Legal',
    children: [
      { label: 'Terms of Service', to: '#' },
      { label: 'Privacy Policy', to: '#' },
      { label: 'Cookie Policy', to: '#' },
    ],
  },
]
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Basic — ARCP docs navigation">
      <div class="w-full rounded-lg border border-(--ui-border) bg-(--ui-bg) p-6">
        <UFooterColumns :columns="docsColumns" />
      </div>
    </GallerySection>

    <GallerySection title="With external links">
      <div class="w-full rounded-lg border border-(--ui-border) bg-(--ui-bg) p-6">
        <UFooterColumns :columns="communityColumns" />
      </div>
    </GallerySection>

    <GallerySection title="Minimal — single column">
      <div class="w-full rounded-lg border border-(--ui-border) bg-(--ui-bg) p-6">
        <UFooterColumns :columns="minimalColumns" />
      </div>
    </GallerySection>

    <GallerySection title="With left / right slots">
      <div class="w-full rounded-lg border border-(--ui-border) bg-(--ui-bg) p-6">
        <UFooterColumns :columns="docsColumns">
          <template #left>
            <div class="flex flex-col gap-2">
              <div class="flex items-center gap-2 text-(--ui-text-highlighted) font-semibold">
                <UIcon name="i-material-symbols-rocket-launch-outline" class="size-5 text-primary" />
                <span>ARCP</span>
              </div>
              <p class="text-sm text-(--ui-text-muted) max-w-[180px]">
                The open agent runtime control protocol.
              </p>
            </div>
          </template>
          <template #right>
            <div class="flex flex-col gap-2">
              <p class="text-xs text-(--ui-text-muted)">Runtime status</p>
              <UBadge color="success" variant="soft" icon="i-material-symbols-check-circle-outline">
                All systems nominal
              </UBadge>
            </div>
          </template>
        </UFooterColumns>
      </div>
    </GallerySection>

    <GallerySection title="Realistic footer usage">
      <div class="w-full rounded-lg border border-(--ui-border) bg-(--ui-bg-muted) p-8">
        <UFooterColumns :columns="docsColumns" />
        <div class="mt-8 border-t border-(--ui-border) pt-6 flex items-center justify-between text-xs text-(--ui-text-muted)">
          <span>© 2026 Agent Runtime Control Protocol. All rights reserved.</span>
          <div class="flex items-center gap-4">
            <ULink to="#" class="hover:text-(--ui-text)">Terms</ULink>
            <ULink to="#" class="hover:text-(--ui-text)">Privacy</ULink>
            <ULink to="#" class="hover:text-(--ui-text)">License</ULink>
          </div>
        </div>
      </div>
    </GallerySection>
  </div>
</template>
