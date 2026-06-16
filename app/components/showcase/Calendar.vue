<script setup lang="ts">
import { ref } from 'vue'
import { CalendarDate } from '@internationalized/date'

const colors = ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'] as const
const variants = ['solid', 'outline', 'soft', 'subtle'] as const
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const

// Single date selection — schedule a job run
const selectedDate = ref<InstanceType<typeof CalendarDate> | undefined>(
  new CalendarDate(2026, 6, 20)
)

// Range selection — define a lease window
const leaseRange = ref<{ start?: InstanceType<typeof CalendarDate>; end?: InstanceType<typeof CalendarDate> } | null>({
  start: new CalendarDate(2026, 6, 10),
  end: new CalendarDate(2026, 6, 18),
})

// Multiple selection — mark agent maintenance windows
const maintenanceDates = ref<InstanceType<typeof CalendarDate>[]>([
  new CalendarDate(2026, 6, 3),
  new CalendarDate(2026, 6, 9),
  new CalendarDate(2026, 6, 17),
])
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Colors">
      <div class="flex flex-wrap gap-6">
        <div v-for="c in colors" :key="c" class="flex flex-col items-center gap-2">
          <span class="text-xs text-muted capitalize">{{ c }}</span>
          <UCalendar :color="c" size="xs" />
        </div>
      </div>
    </GallerySection>

    <GallerySection title="Variants">
      <div class="flex flex-wrap gap-6">
        <div v-for="v in variants" :key="v" class="flex flex-col items-center gap-2">
          <span class="text-xs text-muted capitalize">{{ v }}</span>
          <UCalendar color="primary" :variant="v" size="xs" />
        </div>
      </div>
    </GallerySection>

    <GallerySection title="Sizes">
      <div class="flex flex-wrap items-start gap-6">
        <div v-for="s in sizes" :key="s" class="flex flex-col items-center gap-2">
          <span class="text-xs text-muted uppercase">{{ s }}</span>
          <UCalendar :size="s" />
        </div>
      </div>
    </GallerySection>

    <GallerySection title="Range selection — lease window">
      <UCalendar
        v-model="leaseRange"
        range
        color="info"
        variant="soft"
        :month-controls="true"
        :year-controls="false"
      />
      <p v-if="leaseRange?.start && leaseRange?.end" class="text-xs text-muted">
        Lease active:
        {{ leaseRange.start.toString() }} → {{ leaseRange.end.toString() }}
      </p>
    </GallerySection>

    <GallerySection title="Multiple selection — maintenance windows">
      <UCalendar
        v-model="maintenanceDates"
        multiple
        color="warning"
        variant="outline"
      />
      <p class="text-xs text-muted">
        {{ maintenanceDates.length }} maintenance window(s) scheduled
      </p>
    </GallerySection>

    <GallerySection title="Schedule a job run">
      <UCalendar
        v-model="selectedDate"
        color="primary"
        variant="solid"
        :month-controls="true"
        :year-controls="true"
        :week-numbers="true"
      />
      <p v-if="selectedDate" class="text-xs text-muted">
        Job scheduled for: {{ selectedDate.toString() }}
      </p>
    </GallerySection>

    <GallerySection title="States">
      <div class="flex flex-wrap gap-6">
        <div class="flex flex-col gap-1">
          <span class="text-xs text-muted">Disabled</span>
          <UCalendar disabled color="neutral" variant="soft" size="sm" />
        </div>
        <div class="flex flex-col gap-1">
          <span class="text-xs text-muted">Read-only</span>
          <UCalendar readonly :model-value="new CalendarDate(2026, 6, 15)" color="secondary" variant="subtle" size="sm" />
        </div>
      </div>
    </GallerySection>
  </div>
</template>
