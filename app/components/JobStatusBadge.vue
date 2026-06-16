<script setup lang="ts">
type BadgeColor = 'primary' | 'secondary' | 'success' | 'info' | 'warning' | 'error' | 'neutral'

const props = defineProps<{ status: string }>()

const map: Record<string, { color: BadgeColor; icon: string; label: string }> = {
  pending: { color: 'neutral', icon: 'i-material-symbols-schedule-outline', label: 'pending' },
  running: { color: 'info', icon: 'i-material-symbols-play-circle-outline', label: 'running' },
  success: { color: 'success', icon: 'i-material-symbols-check-circle-outline', label: 'success' },
  error: { color: 'error', icon: 'i-material-symbols-error-outline', label: 'error' },
  cancelled: {
    color: 'warning',
    icon: 'i-material-symbols-do-not-disturb-on-outline',
    label: 'cancelled',
  },
  timed_out: { color: 'warning', icon: 'i-material-symbols-timer-off-outline', label: 'timed out' },
}

const meta = computed(
  () =>
    map[props.status] ?? {
      color: 'neutral' as BadgeColor,
      icon: 'i-material-symbols-help-outline',
      label: props.status,
    },
)
</script>

<template>
  <UBadge :color="meta.color" :icon="meta.icon" variant="soft" size="sm">{{ meta.label }}</UBadge>
</template>
