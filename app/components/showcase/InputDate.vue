<script setup lang="ts">
import { ref } from 'vue'
import { CalendarDate } from '@internationalized/date'

const colors = ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'] as const
const variants = ['outline', 'soft', 'subtle', 'ghost'] as const
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const

const today = new CalendarDate(2026, 6, 15)
const leaseStart = new CalendarDate(2026, 6, 20)
const leaseEnd = new CalendarDate(2026, 6, 30)

const singleDate = ref(today)
const rangeDate = ref({ start: leaseStart, end: leaseEnd })
const jobScheduleDate = ref(today)
const leaseRange = ref({ start: leaseStart, end: leaseEnd })
const sessionExpiry = ref(leaseEnd)
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Variants">
      <div class="flex flex-col gap-3">
        <div class="flex flex-wrap gap-4">
          <UInputDate
            v-for="v in variants"
            :key="v"
            :default-value="today"
            :variant="v"
          />
        </div>
        <div class="flex flex-wrap gap-2">
          <span v-for="v in variants" :key="v" class="capitalize text-xs text-muted w-32 text-center">{{ v }}</span>
        </div>
      </div>
    </GallerySection>

    <GallerySection title="Colors">
      <div class="flex flex-col gap-3">
        <div class="flex flex-wrap gap-4">
          <UInputDate
            v-for="c in colors"
            :key="c"
            :default-value="today"
            :color="c"
            variant="outline"
            :highlight="true"
          />
        </div>
        <div class="flex flex-wrap gap-2">
          <span v-for="c in colors" :key="c" class="capitalize text-xs text-muted w-24 text-center">{{ c }}</span>
        </div>
      </div>
    </GallerySection>

    <GallerySection title="Sizes">
      <div class="flex flex-col gap-3">
        <div class="flex flex-wrap items-center gap-4">
          <UInputDate
            v-for="s in sizes"
            :key="s"
            :default-value="today"
            :size="s"
            variant="outline"
          />
        </div>
        <div class="flex flex-wrap gap-2">
          <span v-for="s in sizes" :key="s" class="uppercase text-xs text-muted w-28 text-center">{{ s }}</span>
        </div>
      </div>
    </GallerySection>

    <GallerySection title="With icons">
      <div class="flex flex-wrap gap-4">
        <UInputDate
          :default-value="today"
          leading-icon="i-material-symbols-calendar-today-outline"
          variant="outline"
          color="primary"
        />
        <UInputDate
          :default-value="today"
          trailing-icon="i-material-symbols-event-outline"
          variant="soft"
          color="secondary"
        />
        <UInputDate
          :default-value="today"
          leading-icon="i-material-symbols-schedule-outline"
          variant="subtle"
          color="info"
        />
      </div>
    </GallerySection>

    <GallerySection title="States">
      <div class="flex flex-wrap gap-4">
        <div class="flex flex-col gap-1 items-start">
          <span class="text-xs text-muted">Disabled</span>
          <UInputDate
            :default-value="today"
            disabled
            variant="outline"
          />
        </div>
        <div class="flex flex-col gap-1 items-start">
          <span class="text-xs text-muted">Readonly</span>
          <UInputDate
            :default-value="today"
            readonly
            variant="subtle"
          />
        </div>
        <div class="flex flex-col gap-1 items-start">
          <span class="text-xs text-muted">Highlighted</span>
          <UInputDate
            :default-value="today"
            :highlight="true"
            color="primary"
            variant="outline"
          />
        </div>
      </div>
    </GallerySection>

    <GallerySection title="Date range">
      <div class="flex flex-wrap gap-4">
        <div class="flex flex-col gap-1 items-start">
          <span class="text-xs text-muted">Default separator</span>
          <UInputDate
            v-model="rangeDate"
            :range="true"
            variant="outline"
            color="primary"
            leading-icon="i-material-symbols-date-range-outline"
          />
        </div>
        <div class="flex flex-col gap-1 items-start">
          <span class="text-xs text-muted">Custom separator</span>
          <UInputDate
            :default-value="{ start: leaseStart, end: leaseEnd }"
            :range="true"
            variant="soft"
            color="info"
            separator-icon="i-material-symbols-arrow-forward"
          />
        </div>
      </div>
    </GallerySection>

    <GallerySection title="Realistic usage — Job scheduler">
      <div class="flex flex-col gap-4 w-full max-w-sm p-4 rounded-lg ring ring-accented bg-elevated/30">
        <div class="flex items-center gap-2">
          <UIcon name="i-material-symbols-rocket-launch-outline" class="size-5 text-primary" />
          <span class="text-sm font-medium text-highlighted">Schedule agent job</span>
        </div>
        <div class="flex flex-col gap-3">
          <div class="flex flex-col gap-1">
            <label class="text-xs text-muted uppercase tracking-wide">Start date</label>
            <UInputDate
              v-model="jobScheduleDate"
              variant="outline"
              color="primary"
              size="md"
              leading-icon="i-material-symbols-calendar-today-outline"
              :highlight="true"
            />
          </div>
          <div class="flex flex-col gap-1">
            <label class="text-xs text-muted uppercase tracking-wide">Lease window</label>
            <UInputDate
              v-model="leaseRange"
              :range="true"
              variant="outline"
              color="info"
              size="md"
              leading-icon="i-material-symbols-timer-outline"
              separator-icon="i-material-symbols-arrow-forward"
            />
          </div>
          <div class="flex flex-col gap-1">
            <label class="text-xs text-muted uppercase tracking-wide">Session expiry</label>
            <UInputDate
              v-model="sessionExpiry"
              variant="outline"
              color="warning"
              size="md"
              leading-icon="i-material-symbols-event-busy-outline"
            />
          </div>
        </div>
        <UButton
          size="sm"
          color="primary"
          icon="i-material-symbols-send-outline"
        >
          Schedule job
        </UButton>
      </div>
    </GallerySection>
  </div>
</template>
