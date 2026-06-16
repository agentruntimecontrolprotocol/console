<script setup lang="ts">
const colors = ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'] as const
const variants = ['outline', 'soft', 'subtle', 'ghost'] as const
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const

const jobStartTime = ref()
const sessionTime = ref()
const leaseStart = ref()
const leaseEnd = ref()
const rangeValue = ref()
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Variants">
      <div class="flex flex-wrap gap-4">
        <UInputTime
          v-for="v in variants"
          :key="v"
          :variant="v"
          class="w-40"
        />
      </div>
    </GallerySection>

    <GallerySection title="Colors">
      <div class="flex flex-wrap gap-4">
        <UInputTime
          v-for="c in colors"
          :key="c"
          :color="c"
          variant="outline"
          class="w-40"
        />
      </div>
    </GallerySection>

    <GallerySection title="Sizes">
      <div class="flex flex-wrap items-center gap-4">
        <UInputTime
          v-for="s in sizes"
          :key="s"
          :size="s"
          class="w-40"
        />
      </div>
    </GallerySection>

    <GallerySection title="States">
      <div class="flex flex-wrap gap-4">
        <UInputTime class="w-40" />
        <UInputTime highlight class="w-40" />
        <UInputTime disabled class="w-40" />
        <UInputTime readonly class="w-40" />
      </div>
    </GallerySection>

    <GallerySection title="With icons">
      <div class="flex flex-wrap gap-4">
        <UInputTime
          leading-icon="i-material-symbols-schedule-outline"
          color="primary"
          class="w-44"
        />
        <UInputTime
          trailing-icon="i-material-symbols-alarm-outline"
          color="info"
          variant="soft"
          class="w-44"
        />
        <UInputTime
          leading-icon="i-material-symbols-timer-outline"
          color="warning"
          variant="subtle"
          class="w-44"
        />
      </div>
    </GallerySection>

    <GallerySection title="Range mode">
      <div class="flex flex-col gap-2">
        <span class="text-sm text-dimmed">Select a session window (start — end)</span>
        <UInputTime
          v-model="rangeValue"
          range
          color="primary"
          class="w-64"
        />
      </div>
    </GallerySection>

    <GallerySection title="Realistic usage — Agent schedule">
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div class="flex flex-col gap-1">
          <span class="text-sm font-medium">Job start time</span>
          <UInputTime
            v-model="jobStartTime"
            color="primary"
            leading-icon="i-material-symbols-rocket-launch-outline"
            class="w-full"
          />
          <span class="text-xs text-dimmed">Scheduled dispatch time for the job</span>
        </div>

        <div class="flex flex-col gap-1">
          <span class="text-sm font-medium">Session window</span>
          <UInputTime
            v-model="sessionTime"
            color="info"
            variant="soft"
            leading-icon="i-material-symbols-schedule-outline"
            class="w-full"
          />
          <span class="text-xs text-dimmed">Agent session active period start</span>
        </div>

        <div class="flex flex-col gap-1">
          <span class="text-sm font-medium">Lease renewal time</span>
          <UInputTime
            v-model="leaseStart"
            color="success"
            variant="subtle"
            leading-icon="i-material-symbols-timer-outline"
            class="w-full"
          />
          <span class="text-xs text-dimmed">Next runtime lease renewal checkpoint</span>
        </div>
      </div>
    </GallerySection>
  </div>
</template>
