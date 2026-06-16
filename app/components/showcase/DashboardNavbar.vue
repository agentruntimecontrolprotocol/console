<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Basic — title + icon">
      <GalleryFrame height="24rem">
        <UDashboardGroup class="h-full w-full">
          <UDashboardNavbar
            title="Agent Runtime"
            icon="i-material-symbols-hub-outline"
          />
        </UDashboardGroup>
      </GalleryFrame>
    </GallerySection>

    <GallerySection title="Toggle side — left (default)">
      <GalleryFrame height="24rem">
        <UDashboardGroup class="h-full w-full">
          <UDashboardNavbar
            title="Jobs"
            icon="i-material-symbols-work-outline"
            toggle-side="left"
          />
        </UDashboardGroup>
      </GalleryFrame>
    </GallerySection>

    <GallerySection title="Toggle side — right">
      <GalleryFrame height="24rem">
        <UDashboardGroup class="h-full w-full">
          <UDashboardNavbar
            title="Sessions"
            icon="i-material-symbols-history-outline"
            toggle-side="right"
          />
        </UDashboardGroup>
      </GalleryFrame>
    </GallerySection>

    <GallerySection title="Toggle hidden">
      <GalleryFrame height="24rem">
        <UDashboardGroup class="h-full w-full">
          <UDashboardNavbar
            title="Traces"
            icon="i-material-symbols-timeline-outline"
            :toggle="false"
          />
        </UDashboardGroup>
      </GalleryFrame>
    </GallerySection>

    <GallerySection title="Slot — right actions">
      <GalleryFrame height="24rem">
        <UDashboardGroup class="h-full w-full">
          <UDashboardNavbar
            title="Runtime Leases"
            icon="i-material-symbols-lock-clock-outline"
          >
            <template #right>
              <UButton
                icon="i-material-symbols-add-circle-outline"
                color="primary"
                size="sm"
              >
                New Lease
              </UButton>
              <UButton
                icon="i-material-symbols-refresh"
                color="neutral"
                variant="ghost"
                size="sm"
              />
            </template>
          </UDashboardNavbar>
        </UDashboardGroup>
      </GalleryFrame>
    </GallerySection>

    <GallerySection title="Slot — center search">
      <GalleryFrame height="24rem">
        <UDashboardGroup class="h-full w-full">
          <UDashboardNavbar
            title="Events"
            icon="i-material-symbols-notifications-active-outline"
          >
            <UInput
              placeholder="Search events…"
              icon="i-material-symbols-search"
              size="sm"
              class="w-64"
            />
          </UDashboardNavbar>
        </UDashboardGroup>
      </GalleryFrame>
    </GallerySection>

    <GallerySection title="Slot — leading badge">
      <GalleryFrame height="24rem">
        <UDashboardGroup class="h-full w-full">
          <UDashboardNavbar title="ARCP Console">
            <template #leading>
              <UBadge color="primary" variant="soft" size="sm">
                <UIcon name="i-material-symbols-bolt" class="size-3.5" />
                v2.4.1
              </UBadge>
            </template>
          </UDashboardNavbar>
        </UDashboardGroup>
      </GalleryFrame>
    </GallerySection>

    <GallerySection title="Realistic — agent dashboard navbar">
      <GalleryFrame height="24rem">
        <UDashboardGroup class="h-full w-full">
          <UDashboardNavbar
            title="Agent Runtime Console"
            icon="i-material-symbols-smart-toy-outline"
          >
            <UInput
              placeholder="Find jobs, agents, traces…"
              icon="i-material-symbols-search"
              size="sm"
              class="w-72"
            />
            <template #right>
              <UBadge color="success" variant="soft" size="sm">
                <UIcon name="i-material-symbols-circle" class="size-2 mr-1" />
                Runtime healthy
              </UBadge>
              <UButton
                icon="i-material-symbols-settings-outline"
                color="neutral"
                variant="ghost"
                size="sm"
              />
              <UAvatar
                src=""
                alt="Operator"
                size="sm"
                icon="i-material-symbols-person-outline"
              />
            </template>
          </UDashboardNavbar>
        </UDashboardGroup>
      </GalleryFrame>
    </GallerySection>
  </div>
</template>
