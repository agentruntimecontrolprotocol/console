<script setup lang="ts">
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const formats = ['hex', 'rgb', 'hsl', 'cmyk', 'lab'] as const

const agentColor = ref('#3B82F6')
const traceColor = ref('#10B981')
const sessionColor = ref('#F59E0B')
const disabledColor = ref('#6B7280')

const activeFormat = ref<'hex' | 'rgb' | 'hsl' | 'cmyk' | 'lab'>('hex')
const formatColor = ref('#8B5CF6')

const sizeColor = ref('#EF4444')
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Default">
      <div class="flex flex-col gap-2 items-center">
        <UColorPicker v-model="agentColor" />
        <span class="text-sm text-muted font-mono">Agent highlight: {{ agentColor }}</span>
      </div>
    </GallerySection>

    <GallerySection title="Sizes">
      <div class="flex flex-wrap gap-6 items-start">
        <div v-for="s in sizes" :key="s" class="flex flex-col items-center gap-2">
          <UColorPicker v-model="sizeColor" :size="s" />
          <span class="text-xs text-muted capitalize">{{ s }}</span>
        </div>
      </div>
    </GallerySection>

    <GallerySection title="Color Formats">
      <div class="flex flex-col gap-4 items-start">
        <div class="flex gap-2 flex-wrap">
          <UButton
            v-for="f in formats"
            :key="f"
            :variant="activeFormat === f ? 'solid' : 'outline'"
            color="primary"
            size="sm"
            class="uppercase"
            @click="activeFormat = f"
          >{{ f }}</UButton>
        </div>
        <UColorPicker v-model="formatColor" :format="activeFormat" />
        <span class="text-sm text-muted font-mono">Runtime trace color ({{ activeFormat }}): {{ formatColor }}</span>
      </div>
    </GallerySection>

    <GallerySection title="States">
      <div class="flex flex-wrap gap-8 items-start">
        <div class="flex flex-col items-center gap-2">
          <UColorPicker v-model="traceColor" />
          <span class="text-xs text-muted">Enabled — trace event</span>
        </div>
        <div class="flex flex-col items-center gap-2">
          <UColorPicker v-model="disabledColor" disabled />
          <span class="text-xs text-muted">Disabled — lease locked</span>
        </div>
      </div>
    </GallerySection>

    <GallerySection title="Realistic Usage — Session Label Colors">
      <div class="flex flex-col gap-4 w-full max-w-sm">
        <div class="flex items-center gap-4 p-3 rounded-lg border border-default">
          <div
            class="size-8 rounded-full flex-shrink-0 ring-2 ring-white shadow"
            :style="{ backgroundColor: agentColor }"
          />
          <div class="flex flex-col gap-1 flex-1">
            <span class="text-sm font-medium">Agent color tag</span>
            <span class="text-xs text-muted font-mono">{{ agentColor }}</span>
          </div>
          <UColorPicker v-model="agentColor" size="sm" />
        </div>
        <div class="flex items-center gap-4 p-3 rounded-lg border border-default">
          <div
            class="size-8 rounded-full flex-shrink-0 ring-2 ring-white shadow"
            :style="{ backgroundColor: sessionColor }"
          />
          <div class="flex flex-col gap-1 flex-1">
            <span class="text-sm font-medium">Session color tag</span>
            <span class="text-xs text-muted font-mono">{{ sessionColor }}</span>
          </div>
          <UColorPicker v-model="sessionColor" size="sm" />
        </div>
      </div>
    </GallerySection>
  </div>
</template>
