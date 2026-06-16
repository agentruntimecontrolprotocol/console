<script setup lang="ts">
const colors = ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'] as const
const variants = ['outline', 'soft', 'subtle', 'ghost'] as const
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const

const colorValues = ref<string[]>([])
const variantValues = ref<string[]>([])
const sizeValues = ref<string[]>([])
const maskValue = ref<string[]>([])
const otpValue = ref<string[]>([])
const disabledValue = ref<string[]>([])
const sessionPin = ref<string[]>([])
const completedPin = ref<string[]>([])
const isComplete = ref(false)

function onComplete(val: string[]) {
  isComplete.value = true
  completedPin.value = val
}
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Colors">
      <div class="flex flex-col gap-4">
        <div v-for="c in colors" :key="c" class="flex items-center gap-3">
          <span class="w-20 text-sm text-muted capitalize">{{ c }}</span>
          <UPinInput :key="c" v-model="colorValues" :color="c" :length="5" :placeholder="'·'" />
        </div>
      </div>
    </GallerySection>

    <GallerySection title="Variants">
      <div class="flex flex-col gap-4">
        <div v-for="v in variants" :key="v" class="flex items-center gap-3">
          <span class="w-20 text-sm text-muted capitalize">{{ v }}</span>
          <UPinInput v-model="variantValues" :variant="v" :length="5" :placeholder="'·'" />
        </div>
      </div>
    </GallerySection>

    <GallerySection title="Sizes">
      <div class="flex flex-col gap-4">
        <div v-for="s in sizes" :key="s" class="flex items-center gap-3">
          <span class="w-20 text-sm text-muted capitalize">{{ s }}</span>
          <UPinInput v-model="sizeValues" :size="s" :length="5" :placeholder="'·'" />
        </div>
      </div>
    </GallerySection>

    <GallerySection title="Masked (lease secret)">
      <div class="flex flex-col gap-2">
        <p class="text-sm text-muted">Enter lease token — characters are hidden</p>
        <UPinInput v-model="maskValue" :mask="true" :length="6" color="warning" placeholder="·" />
      </div>
    </GallerySection>

    <GallerySection title="OTP (session auth)">
      <div class="flex flex-col gap-2">
        <p class="text-sm text-muted">One-time passcode for runtime session authentication</p>
        <UPinInput v-model="otpValue" :otp="true" type="number" :length="6" color="info" placeholder="0" />
      </div>
    </GallerySection>

    <GallerySection title="States">
      <div class="flex flex-col gap-4">
        <div class="flex items-center gap-3">
          <span class="w-24 text-sm text-muted">Disabled</span>
          <UPinInput v-model="disabledValue" :disabled="true" :length="5" placeholder="·" />
        </div>
        <div class="flex items-center gap-3">
          <span class="w-24 text-sm text-muted">Highlight</span>
          <UPinInput v-model="disabledValue" :highlight="true" :length="5" color="primary" placeholder="·" />
        </div>
      </div>
    </GallerySection>

    <GallerySection title="Realistic usage — agent session PIN">
      <div class="flex flex-col gap-3 w-full max-w-sm">
        <p class="text-sm font-medium">Enter your 6-digit agent session PIN to authorize runtime access</p>
        <UPinInput
          v-model="sessionPin"
          :length="6"
          type="number"
          color="primary"
          variant="outline"
          size="lg"
          placeholder="·"
          @complete="onComplete"
        />
        <UAlert
          v-if="isComplete"
          color="success"
          variant="soft"
          title="PIN accepted"
          description="Agent session authorized. Runtime lease granted."
          icon="i-material-symbols-check-circle-outline"
        />
        <p v-else class="text-xs text-muted">
          Session will be scoped to the current trace context once verified.
        </p>
      </div>
    </GallerySection>
  </div>
</template>
