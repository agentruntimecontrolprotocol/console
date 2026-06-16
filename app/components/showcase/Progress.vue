<script setup lang="ts">
const colors = ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'] as const
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const animations = ['carousel', 'carousel-inverse', 'swing', 'elastic'] as const

const jobProgress = ref(68)
const uploadProgress = ref(42)
const agentSteps = ref(['Queued', 'Assigned', 'Running', 'Verifying', 'Done'])
const currentStep = ref(3)
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Colors">
      <div class="flex w-full max-w-md flex-col gap-3">
        <div v-for="c in colors" :key="c" class="flex flex-col gap-1">
          <span class="text-xs text-dimmed capitalize">{{ c }}</span>
          <UProgress :color="c" :model-value="65" />
        </div>
      </div>
    </GallerySection>

    <GallerySection title="Sizes">
      <div class="flex w-full max-w-md flex-col gap-3">
        <div v-for="s in sizes" :key="s" class="flex flex-col gap-1">
          <span class="text-xs text-dimmed uppercase">{{ s }}</span>
          <UProgress :size="s" :model-value="55" />
        </div>
      </div>
    </GallerySection>

    <GallerySection title="With Status">
      <div class="flex w-full max-w-md flex-col gap-3">
        <UProgress :model-value="jobProgress" status color="primary" />
        <UProgress :model-value="uploadProgress" status color="success" />
        <UProgress :model-value="90" status color="warning" inverted />
      </div>
    </GallerySection>

    <GallerySection title="Indeterminate (animations)">
      <div class="flex w-full max-w-md flex-col gap-3">
        <div v-for="a in animations" :key="a" class="flex flex-col gap-1">
          <span class="text-xs text-dimmed">{{ a }}</span>
          <UProgress :animation="a" color="primary" />
        </div>
      </div>
    </GallerySection>

    <GallerySection title="Step Progress">
      <div class="w-full max-w-md">
        <UProgress
          :model-value="currentStep"
          :max="agentSteps"
          color="primary"
          status
        />
      </div>
    </GallerySection>

    <GallerySection title="Vertical Orientation">
      <div class="flex h-32 gap-4">
        <UProgress orientation="vertical" :model-value="75" color="primary" />
        <UProgress orientation="vertical" :model-value="50" color="success" />
        <UProgress orientation="vertical" :model-value="30" color="warning" />
        <UProgress orientation="vertical" color="info" />
      </div>
    </GallerySection>

    <GallerySection title="Realistic — Agent Job Pipeline">
      <div class="flex w-full max-w-lg flex-col gap-4 rounded-lg border border-default p-4">
        <div class="flex items-center justify-between">
          <span class="text-sm font-medium text-highlighted">Job #arcp-9f2a · trace inference</span>
          <UBadge color="success" variant="soft" size="sm">Running</UBadge>
        </div>
        <UProgress :model-value="jobProgress" color="primary" size="lg" status />
        <div class="grid grid-cols-3 gap-2 text-xs text-dimmed">
          <div class="flex flex-col gap-1">
            <span>Lease</span>
            <UProgress :model-value="82" color="warning" size="xs" />
          </div>
          <div class="flex flex-col gap-1">
            <span>CPU</span>
            <UProgress :model-value="47" color="info" size="xs" />
          </div>
          <div class="flex flex-col gap-1">
            <span>Memory</span>
            <UProgress :model-value="61" color="secondary" size="xs" />
          </div>
        </div>
      </div>
    </GallerySection>
  </div>
</template>
