<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Basic usage">
      <div class="w-full rounded-lg border border-default overflow-hidden">
        <UPage>
          <template #left>
            <UPageAside>
              <UPageLinks
                title="Agent Runtime"
                :links="[
                  { label: 'Overview', icon: 'i-material-symbols-dashboard-outline', to: '#' },
                  { label: 'Sessions', icon: 'i-material-symbols-terminal-outline', to: '#' },
                  { label: 'Jobs', icon: 'i-material-symbols-work-outline', to: '#' },
                  { label: 'Traces', icon: 'i-material-symbols-timeline-outline', to: '#' },
                ]"
              />
            </UPageAside>
          </template>
          <div class="p-6 text-sm text-muted">
            <p>Main page content renders here alongside the aside.</p>
          </div>
        </UPage>
      </div>
    </GallerySection>

    <GallerySection title="With top slot">
      <div class="w-full rounded-lg border border-default overflow-hidden">
        <UPage>
          <template #left>
            <UPageAside>
              <template #top>
                <div class="flex items-center gap-2 px-1 pb-2 border-b border-default mb-2">
                  <UIcon name="i-material-symbols-memory-outline" class="size-5 text-primary" />
                  <span class="font-semibold text-sm">ARCP Console</span>
                </div>
              </template>
              <UPageLinks
                title="Navigation"
                :links="[
                  { label: 'Runtimes', icon: 'i-material-symbols-cloud-outline', to: '#' },
                  { label: 'Agents', icon: 'i-material-symbols-smart-toy-outline', to: '#' },
                  { label: 'Leases', icon: 'i-material-symbols-key-outline', to: '#' },
                ]"
              />
            </UPageAside>
          </template>
          <div class="p-6 text-sm text-muted">
            <p>The <code>#top</code> slot pins content above the scrollable region.</p>
          </div>
        </UPage>
      </div>
    </GallerySection>

    <GallerySection title="With bottom slot">
      <div class="w-full rounded-lg border border-default overflow-hidden">
        <UPage>
          <template #left>
            <UPageAside>
              <UPageLinks
                title="Monitoring"
                :links="[
                  { label: 'Events', icon: 'i-material-symbols-event-note-outline', to: '#' },
                  { label: 'Metrics', icon: 'i-material-symbols-bar-chart-outline', to: '#' },
                  { label: 'Alerts', icon: 'i-material-symbols-notifications-outline', to: '#' },
                ]"
              />
              <template #bottom>
                <div class="pt-4 border-t border-default mt-4">
                  <div class="flex items-center gap-2 text-xs text-muted px-1">
                    <UIcon name="i-material-symbols-info-outline" class="size-4 shrink-0" />
                    <span>Runtime v2.4.1 · 3 agents online</span>
                  </div>
                </div>
              </template>
            </UPageAside>
          </template>
          <div class="p-6 text-sm text-muted">
            <p>The <code>#bottom</code> slot sticks status content at the foot of the aside.</p>
          </div>
        </UPage>
      </div>
    </GallerySection>

    <GallerySection title="Realistic sidebar — full layout">
      <div class="w-full rounded-lg border border-default overflow-hidden">
        <UPage>
          <template #left>
            <UPageAside>
              <template #top>
                <div class="flex items-center gap-2 px-1 pb-3 border-b border-default mb-3">
                  <UAvatar icon="i-material-symbols-hub-outline" size="sm" color="primary" variant="soft" />
                  <div class="min-w-0">
                    <p class="truncate text-sm font-semibold leading-tight">prod-cluster-01</p>
                    <p class="text-xs text-muted">Active runtime</p>
                  </div>
                  <UBadge color="success" variant="soft" size="sm" class="ml-auto shrink-0">Live</UBadge>
                </div>
              </template>

              <UPageLinks
                title="Workloads"
                :links="[
                  { label: 'Jobs', icon: 'i-material-symbols-work-outline', to: '#' },
                  { label: 'Agents', icon: 'i-material-symbols-smart-toy-outline', to: '#' },
                  { label: 'Sessions', icon: 'i-material-symbols-terminal-outline', to: '#' },
                ]"
              />
              <UPageLinks
                title="Observability"
                class="mt-4"
                :links="[
                  { label: 'Traces', icon: 'i-material-symbols-timeline-outline', to: '#' },
                  { label: 'Events', icon: 'i-material-symbols-event-note-outline', to: '#' },
                  { label: 'Leases', icon: 'i-material-symbols-key-outline', to: '#' },
                ]"
              />

              <template #bottom>
                <div class="pt-3 border-t border-default mt-4 space-y-1">
                  <UPageLinks
                    :links="[
                      { label: 'Settings', icon: 'i-material-symbols-settings-outline', to: '#' },
                      { label: 'Documentation', icon: 'i-material-symbols-menu-book-outline', to: '#' },
                    ]"
                  />
                </div>
              </template>
            </UPageAside>
          </template>

          <div class="p-6 space-y-4">
            <h2 class="text-base font-semibold">Job Queue</h2>
            <p class="text-sm text-muted">Displaying active jobs dispatched to prod-cluster-01.</p>
            <div class="flex gap-2">
              <UBadge color="info" variant="soft" icon="i-material-symbols-pending-outline">4 pending</UBadge>
              <UBadge color="success" variant="soft" icon="i-material-symbols-check-circle-outline">12 completed</UBadge>
              <UBadge color="error" variant="soft" icon="i-material-symbols-error-outline">1 failed</UBadge>
            </div>
          </div>
        </UPage>
      </div>
    </GallerySection>
  </div>
</template>
