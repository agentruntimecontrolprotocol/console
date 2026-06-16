<script setup lang="ts">
const colors = ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'] as const
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const

const jobSteps = [
  { value: 'queue', title: 'Queued', description: 'Job accepted by runtime', icon: 'i-material-symbols-inbox-outline' },
  { value: 'schedule', title: 'Scheduled', description: 'Agent assigned a lease', icon: 'i-material-symbols-schedule-outline' },
  { value: 'run', title: 'Running', description: 'Executing agent logic', icon: 'i-material-symbols-play-circle-outline' },
  { value: 'done', title: 'Complete', description: 'Trace emitted & sealed', icon: 'i-material-symbols-check-circle-outline' },
]

const sessionSteps = [
  { value: 'init', title: 'Init', description: 'Session context created' },
  { value: 'auth', title: 'Auth', description: 'Identity verified' },
  { value: 'connect', title: 'Connect', description: 'Agent channel open' },
  { value: 'active', title: 'Active', description: 'Events streaming' },
  { value: 'close', title: 'Closed', description: 'Session sealed' },
]

const deploySteps = [
  { value: 'validate', title: 'Validate', description: 'Schema & config checks', icon: 'i-material-symbols-fact-check-outline' },
  { value: 'build', title: 'Build', description: 'Runtime image assembled', icon: 'i-material-symbols-build-outline' },
  { value: 'publish', title: 'Publish', description: 'Pushed to registry', icon: 'i-material-symbols-cloud-upload-outline' },
  { value: 'activate', title: 'Activate', description: 'Lease granted & live', icon: 'i-material-symbols-rocket-launch-outline' },
]

const activeJobStep = ref('run')
const activeDeployStep = ref('validate')
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Default (horizontal)">
      <UStepper :items="jobSteps" default-value="run" class="w-full max-w-2xl" />
    </GallerySection>

    <GallerySection title="Colors">
      <div class="flex w-full max-w-2xl flex-col gap-6">
        <UStepper
          v-for="c in colors"
          :key="c"
          :color="c"
          :items="jobSteps"
          default-value="schedule"
          size="sm"
          class="w-full"
        />
      </div>
    </GallerySection>

    <GallerySection title="Sizes">
      <div class="flex w-full max-w-2xl flex-col gap-6">
        <UStepper
          v-for="s in sizes"
          :key="s"
          :size="s"
          :items="sessionSteps"
          default-value="auth"
          class="w-full"
        />
      </div>
    </GallerySection>

    <GallerySection title="Vertical orientation">
      <UStepper
        :items="deploySteps"
        orientation="vertical"
        default-value="build"
        color="success"
        class="max-w-xs"
      />
    </GallerySection>

    <GallerySection title="Linear flow — job lifecycle">
      <div class="flex w-full max-w-2xl flex-col gap-4">
        <UStepper
          v-model="activeJobStep"
          :items="jobSteps"
          linear
          color="primary"
          class="w-full"
        />
        <div class="flex gap-2">
          <UButton
            variant="outline"
            color="neutral"
            icon="i-material-symbols-arrow-back"
            :disabled="activeJobStep === 'queue'"
            @click="() => {
              const idx = jobSteps.findIndex(s => s.value === activeJobStep)
              if (idx > 0) activeJobStep = jobSteps[idx - 1].value
            }"
          >
            Previous
          </UButton>
          <UButton
            icon="i-material-symbols-arrow-forward"
            trailing-icon="i-material-symbols-arrow-forward"
            :disabled="activeJobStep === 'done'"
            @click="() => {
              const idx = jobSteps.findIndex(s => s.value === activeJobStep)
              if (idx < jobSteps.length - 1) activeJobStep = jobSteps[idx + 1].value
            }"
          >
            Advance
          </UButton>
        </div>
      </div>
    </GallerySection>

    <GallerySection title="Deploy pipeline (controlled)">
      <div class="flex w-full max-w-2xl flex-col gap-4">
        <UStepper
          v-model="activeDeployStep"
          :items="deploySteps"
          color="info"
          class="w-full"
        />
        <div class="flex gap-2 flex-wrap">
          <UButton
            v-for="step in deploySteps"
            :key="step.value"
            size="sm"
            :variant="activeDeployStep === step.value ? 'solid' : 'outline'"
            color="info"
            @click="activeDeployStep = step.value"
          >
            {{ step.title }}
          </UButton>
        </div>
      </div>
    </GallerySection>

    <GallerySection title="Disabled">
      <UStepper
        :items="jobSteps"
        default-value="queue"
        disabled
        color="neutral"
        class="w-full max-w-2xl"
      />
    </GallerySection>
  </div>
</template>
