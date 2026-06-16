<script setup lang="ts">
const toast = useToast()

const colors = ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'] as const

function showColor(color: typeof colors[number]) {
  toast.add({
    title: `${color.charAt(0).toUpperCase() + color.slice(1)} notification`,
    description: 'Agent runtime event dispatched.',
    icon: 'i-material-symbols-notifications-outline',
    color,
    duration: 4000,
  })
}

function showJobAccepted() {
  toast.add({
    title: 'Job accepted',
    description: 'Runtime lease granted — job-7f3a is now executing.',
    icon: 'i-material-symbols-check-circle-outline',
    color: 'success',
    duration: 5000,
  })
}

function showLeaseExpiring() {
  toast.add({
    title: 'Lease expiring',
    description: 'Session lease for agent-42 expires in 30 s.',
    icon: 'i-material-symbols-timer-outline',
    color: 'warning',
    duration: 0,
    actions: [
      { label: 'Renew', color: 'warning' },
      { label: 'Dismiss', variant: 'ghost', color: 'neutral' },
    ],
  })
}

function showSessionError() {
  toast.add({
    title: 'Session terminated',
    description: 'Unhandled exception in trace span trace-c9d1.',
    icon: 'i-material-symbols-error-outline',
    color: 'error',
    duration: 6000,
    actions: [
      { label: 'View logs', color: 'error', variant: 'outline' },
    ],
  })
}

function showHorizontal() {
  toast.add({
    title: 'Event stream connected',
    description: 'Receiving runtime events from cluster-east-1.',
    icon: 'i-material-symbols-stream-outline',
    color: 'info',
    orientation: 'horizontal',
    duration: 5000,
  })
}

function showNoProgress() {
  toast.add({
    title: 'Agent queued',
    description: 'Waiting for an available runtime slot.',
    icon: 'i-material-symbols-hourglass-outline',
    color: 'neutral',
    progress: false,
    duration: 4000,
  })
}

function showNoClose() {
  toast.add({
    title: 'Trace recorded',
    description: 'Span data written to the observability store.',
    icon: 'i-material-symbols-account-tree-outline',
    color: 'secondary',
    close: false,
    duration: 3000,
  })
}
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Colors">
      <div class="flex flex-wrap gap-2">
        <UButton
          v-for="c in colors"
          :key="c"
          :color="c"
          variant="soft"
          class="capitalize"
          @click="showColor(c)"
        >
          {{ c }}
        </UButton>
      </div>
    </GallerySection>

    <GallerySection title="With actions">
      <div class="flex flex-wrap gap-2">
        <UButton
          icon="i-material-symbols-check-circle-outline"
          color="success"
          variant="soft"
          @click="showJobAccepted"
        >
          Job accepted
        </UButton>
        <UButton
          icon="i-material-symbols-timer-outline"
          color="warning"
          variant="soft"
          @click="showLeaseExpiring"
        >
          Lease expiring (sticky)
        </UButton>
        <UButton
          icon="i-material-symbols-error-outline"
          color="error"
          variant="soft"
          @click="showSessionError"
        >
          Session error
        </UButton>
      </div>
    </GallerySection>

    <GallerySection title="Orientation">
      <UButton
        icon="i-material-symbols-stream-outline"
        color="info"
        variant="soft"
        @click="showHorizontal"
      >
        Horizontal layout
      </UButton>
    </GallerySection>

    <GallerySection title="States">
      <div class="flex flex-wrap gap-2">
        <UButton
          icon="i-material-symbols-hourglass-outline"
          color="neutral"
          variant="outline"
          @click="showNoProgress"
        >
          No progress bar
        </UButton>
        <UButton
          icon="i-material-symbols-account-tree-outline"
          color="secondary"
          variant="outline"
          @click="showNoClose"
        >
          No close button
        </UButton>
      </div>
    </GallerySection>
  </div>
</template>
