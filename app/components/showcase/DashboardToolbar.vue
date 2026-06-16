<script setup lang="ts">
const filter = ref('all')
const filterOptions = [
  { label: 'All', value: 'all' },
  { label: 'Running', value: 'running' },
  { label: 'Queued', value: 'queued' },
  { label: 'Failed', value: 'failed' },
]
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Basic (left / right slots)">
      <GalleryFrame height="24rem">
        <UDashboardGroup class="h-full w-full">
          <UDashboardPanel class="flex-1 min-w-0">
            <UDashboardToolbar>
              <template #left>
                <span class="text-sm font-medium text-highlighted">Active Jobs</span>
              </template>
              <template #right>
                <UButton size="sm" icon="i-material-symbols-refresh" variant="ghost" color="neutral">Refresh</UButton>
              </template>
            </UDashboardToolbar>
          </UDashboardPanel>
        </UDashboardGroup>
      </GalleryFrame>
    </GallerySection>

    <GallerySection title="With filters and actions">
      <GalleryFrame height="24rem">
        <UDashboardGroup class="h-full w-full">
          <UDashboardPanel class="flex-1 min-w-0">
            <UDashboardToolbar>
              <template #left>
                <USelectMenu
                  v-model="filter"
                  :items="filterOptions"
                  value-key="value"
                  size="sm"
                  class="w-36"
                />
              </template>
              <template #right>
                <UButton size="sm" icon="i-material-symbols-rocket-launch-outline" color="primary">New Job</UButton>
              </template>
            </UDashboardToolbar>
          </UDashboardPanel>
        </UDashboardGroup>
      </GalleryFrame>
    </GallerySection>

    <GallerySection title="Agent session toolbar">
      <GalleryFrame height="24rem">
        <UDashboardGroup class="h-full w-full">
          <UDashboardPanel class="flex-1 min-w-0">
            <UDashboardToolbar>
              <template #left>
                <UBadge color="success" variant="soft" size="sm" icon="i-material-symbols-circle">
                  3 agents running
                </UBadge>
                <UBadge color="warning" variant="soft" size="sm" icon="i-material-symbols-timer-outline" class="ml-2">
                  2 leases expiring
                </UBadge>
              </template>
              <template #right>
                <UButton size="sm" icon="i-material-symbols-stop-circle-outline" color="error" variant="soft">
                  Terminate all
                </UButton>
                <UButton size="sm" icon="i-material-symbols-settings-outline" variant="ghost" color="neutral" class="ml-1" />
              </template>
            </UDashboardToolbar>
          </UDashboardPanel>
        </UDashboardGroup>
      </GalleryFrame>
    </GallerySection>

    <GallerySection title="Trace viewer toolbar">
      <GalleryFrame height="24rem">
        <UDashboardGroup class="h-full w-full">
          <UDashboardPanel class="flex-1 min-w-0">
            <UDashboardToolbar>
              <template #left>
                <UButton size="xs" icon="i-material-symbols-chevron-left" variant="ghost" color="neutral" />
                <span class="text-xs text-muted mx-2">Trace 14 of 40</span>
                <UButton size="xs" icon="i-material-symbols-chevron-right" variant="ghost" color="neutral" />
              </template>
              <template #right>
                <UButton size="sm" icon="i-material-symbols-download" variant="outline" color="neutral">
                  Export
                </UButton>
                <UButton size="sm" icon="i-material-symbols-open-in-new" variant="ghost" color="neutral" class="ml-1" />
              </template>
            </UDashboardToolbar>
          </UDashboardPanel>
        </UDashboardGroup>
      </GalleryFrame>
    </GallerySection>

    <GallerySection title="Default slot (custom layout)">
      <GalleryFrame height="24rem">
        <UDashboardGroup class="h-full w-full">
          <UDashboardPanel class="flex-1 min-w-0">
            <UDashboardToolbar>
              <div class="flex w-full items-center justify-between gap-4">
                <div class="flex items-center gap-2">
                  <UIcon name="i-material-symbols-memory" class="text-primary" />
                  <span class="text-sm font-medium">Runtime Monitor</span>
                </div>
                <UInput size="sm" placeholder="Search events…" icon="i-material-symbols-search" class="w-56" />
                <div class="flex items-center gap-2">
                  <USwitch size="sm" />
                  <span class="text-xs text-muted">Live</span>
                </div>
              </div>
            </UDashboardToolbar>
          </UDashboardPanel>
        </UDashboardGroup>
      </GalleryFrame>
    </GallerySection>
  </div>
</template>
