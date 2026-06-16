<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Basic panel (header / body / footer slots)">
      <GalleryFrame height="24rem">
        <UDashboardGroup class="h-full w-full">
          <UDashboardPanel>
            <template #header>
              <UDashboardNavbar title="Active Jobs" :toggle="false">
                <template #right>
                  <UButton
                    icon="i-material-symbols-refresh"
                    color="neutral"
                    variant="ghost"
                    size="sm"
                  />
                </template>
              </UDashboardNavbar>
            </template>

            <template #body>
              <div class="flex flex-col gap-2 p-4">
                <div v-for="job in jobs" :key="job.id" class="flex items-center justify-between rounded-md px-3 py-2 bg-(--ui-bg-elevated)">
                  <div class="flex items-center gap-2">
                    <UIcon :name="job.icon" class="size-4 text-(--ui-text-muted)" />
                    <span class="text-sm font-medium">{{ job.name }}</span>
                  </div>
                  <UBadge :color="job.color" variant="soft" size="sm">{{ job.status }}</UBadge>
                </div>
              </div>
            </template>

            <template #footer>
              <div class="flex items-center justify-between border-t border-(--ui-border) px-4 py-2">
                <span class="text-xs text-(--ui-text-muted)">3 of 12 jobs shown</span>
                <UButton variant="link" color="primary" size="xs" trailing-icon="i-material-symbols-arrow-forward">View all</UButton>
              </div>
            </template>
          </UDashboardPanel>
        </UDashboardGroup>
      </GalleryFrame>
    </GallerySection>

    <GallerySection title="Resizable panels side by side">
      <GalleryFrame height="24rem">
        <UDashboardGroup class="h-full w-full">
          <UDashboardPanel id="sessions" :default-size="30" :min-size="20" :max-size="50" :resizable="true">
            <template #header>
              <UDashboardNavbar title="Sessions" :toggle="false" />
            </template>
            <template #body>
              <div class="flex flex-col gap-1 p-3">
                <div
                  v-for="s in sessions"
                  :key="s.id"
                  class="flex items-center gap-2 rounded px-2 py-1.5 cursor-pointer hover:bg-(--ui-bg-elevated)"
                >
                  <span class="size-2 rounded-full flex-shrink-0" :class="s.active ? 'bg-success-500' : 'bg-(--ui-text-dimmed)'" />
                  <span class="text-sm truncate">{{ s.label }}</span>
                </div>
              </div>
            </template>
          </UDashboardPanel>

          <UDashboardPanel id="traces">
            <template #header>
              <UDashboardNavbar title="Trace detail" :toggle="false">
                <template #right>
                  <UBadge color="info" variant="soft" size="sm" icon="i-material-symbols-timeline">live</UBadge>
                </template>
              </UDashboardNavbar>
            </template>
            <template #body>
              <div class="flex flex-col gap-3 p-4">
                <div v-for="span in spans" :key="span.id" class="flex items-start gap-3">
                  <UIcon :name="span.icon" class="size-4 mt-0.5 text-(--ui-text-muted) flex-shrink-0" />
                  <div class="flex flex-col gap-0.5">
                    <span class="text-sm font-medium">{{ span.name }}</span>
                    <span class="text-xs text-(--ui-text-muted)">{{ span.duration }}</span>
                  </div>
                </div>
              </div>
            </template>
          </UDashboardPanel>
        </UDashboardGroup>
      </GalleryFrame>
    </GallerySection>

    <GallerySection title="Panel with toolbar">
      <GalleryFrame height="24rem">
        <UDashboardGroup class="h-full w-full">
          <UDashboardPanel>
            <template #header>
              <UDashboardNavbar title="Runtime Events" :toggle="false" />
              <UDashboardToolbar>
                <template #left>
                  <UButton size="xs" variant="soft" color="primary" icon="i-material-symbols-filter-list">Filter</UButton>
                  <UButton size="xs" variant="ghost" color="neutral" icon="i-material-symbols-sort">Sort</UButton>
                </template>
                <template #right>
                  <UBadge color="success" variant="soft" size="sm">12 events</UBadge>
                </template>
              </UDashboardToolbar>
            </template>
            <template #body>
              <div class="flex flex-col divide-y divide-(--ui-border)">
                <div v-for="ev in events" :key="ev.id" class="flex items-center gap-3 px-4 py-2">
                  <UIcon :name="ev.icon" class="size-4 flex-shrink-0" :class="ev.iconClass" />
                  <span class="text-sm flex-1">{{ ev.message }}</span>
                  <span class="text-xs text-(--ui-text-muted)">{{ ev.time }}</span>
                </div>
              </div>
            </template>
          </UDashboardPanel>
        </UDashboardGroup>
      </GalleryFrame>
    </GallerySection>
  </div>
</template>

<script setup lang="ts">
const jobs = [
  { id: 1, name: 'ingest-pipeline-v3', status: 'running', color: 'success' as const, icon: 'i-material-symbols-play-circle-outline' },
  { id: 2, name: 'embedding-batch-47', status: 'queued', color: 'warning' as const, icon: 'i-material-symbols-schedule' },
  { id: 3, name: 'eval-harness-12', status: 'failed', color: 'error' as const, icon: 'i-material-symbols-error-outline' },
]

const sessions = [
  { id: 's1', label: 'agent-alpha · sess-001', active: true },
  { id: 's2', label: 'agent-beta · sess-002', active: true },
  { id: 's3', label: 'agent-gamma · sess-003', active: false },
  { id: 's4', label: 'agent-delta · sess-004', active: false },
]

const spans = [
  { id: 'sp1', name: 'runtime.dispatch', duration: '2 ms', icon: 'i-material-symbols-send-outline' },
  { id: 'sp2', name: 'agent.tool_call', duration: '148 ms', icon: 'i-material-symbols-build-outline' },
  { id: 'sp3', name: 'lease.renew', duration: '5 ms', icon: 'i-material-symbols-autorenew' },
  { id: 'sp4', name: 'runtime.ack', duration: '1 ms', icon: 'i-material-symbols-check-circle-outline' },
]

const events = [
  { id: 'e1', message: 'Job accepted by runtime scheduler', icon: 'i-material-symbols-check-circle-outline', iconClass: 'text-success-500', time: '00:00:01' },
  { id: 'e2', message: 'Agent lease granted · TTL 60 s', icon: 'i-material-symbols-key-outline', iconClass: 'text-info-500', time: '00:00:02' },
  { id: 'e3', message: 'Tool call dispatched · embed()', icon: 'i-material-symbols-build-outline', iconClass: 'text-primary-500', time: '00:00:03' },
  { id: 'e4', message: 'Lease expiring in 10 s', icon: 'i-material-symbols-timer-outline', iconClass: 'text-warning-500', time: '00:00:51' },
]
</script>
