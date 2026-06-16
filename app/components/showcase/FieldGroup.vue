<script setup lang="ts">
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const

const jobId = ref('')
const namespace = ref('')
const agentName = ref('')
const tag = ref('')
const minTimeout = ref(5)
const maxTimeout = ref(60)
const hostFilter = ref('')
const portFilter = ref('')
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Horizontal (default)">
      <UFieldGroup orientation="horizontal">
        <UInput placeholder="agent-name" icon="i-material-symbols-robot-2-outline" />
        <UInput placeholder="namespace" icon="i-material-symbols-folder-outline" />
        <UButton icon="i-material-symbols-search" color="primary">Search</UButton>
      </UFieldGroup>
    </GallerySection>

    <GallerySection title="Vertical">
      <UFieldGroup orientation="vertical" class="w-full max-w-xs">
        <UInput v-model="agentName" placeholder="Agent name" icon="i-material-symbols-robot-2-outline" />
        <UInput v-model="tag" placeholder="Tag (e.g. prod)" icon="i-material-symbols-label-outline" />
        <UInput placeholder="Runtime endpoint" icon="i-material-symbols-lan-outline" />
      </UFieldGroup>
    </GallerySection>

    <GallerySection title="Sizes">
      <div class="flex flex-col gap-4">
        <UFieldGroup v-for="s in sizes" :key="s" :size="s" orientation="horizontal">
          <UInput :placeholder="`Job ID · ${s}`" icon="i-material-symbols-work-outline" />
          <USelect :items="['queued', 'running', 'done']" placeholder="Status" />
          <UButton color="neutral" variant="outline">Filter</UButton>
        </UFieldGroup>
      </div>
    </GallerySection>

    <GallerySection title="With Select + Input">
      <UFieldGroup orientation="horizontal">
        <USelect
          :items="['us-east-1', 'eu-west-2', 'ap-southeast-1']"
          placeholder="Region"
          icon="i-material-symbols-public-outline"
        />
        <UInput v-model="namespace" placeholder="Namespace" />
        <UInput v-model="jobId" placeholder="Job ID" />
      </UFieldGroup>
    </GallerySection>

    <GallerySection title="Host + Port (realistic usage)">
      <div class="flex flex-col gap-2">
        <span class="text-sm text-[--ui-text-muted]">Runtime endpoint</span>
        <UFieldGroup orientation="horizontal">
          <UInput
            v-model="hostFilter"
            placeholder="hostname or IP"
            icon="i-material-symbols-dns-outline"
            class="flex-1"
          />
          <UInput
            v-model="portFilter"
            placeholder="Port"
            class="w-24"
          />
          <UButton icon="i-material-symbols-cable-outline" color="primary" variant="solid">Connect</UButton>
        </UFieldGroup>
      </div>
    </GallerySection>

    <GallerySection title="Range pair (lease timeout)">
      <div class="flex flex-col gap-2">
        <span class="text-sm text-[--ui-text-muted]">Lease timeout range (seconds)</span>
        <UFieldGroup orientation="horizontal">
          <UInputNumber v-model="minTimeout" placeholder="Min" :min="1" :max="maxTimeout" />
          <UInputNumber v-model="maxTimeout" placeholder="Max" :min="minTimeout" :max="3600" />
        </UFieldGroup>
      </div>
    </GallerySection>

    <GallerySection title="Search bar with action">
      <UFieldGroup orientation="horizontal" class="w-full max-w-md">
        <USelect
          :items="['jobs', 'agents', 'sessions', 'traces', 'events']"
          placeholder="Type"
          icon="i-material-symbols-category-outline"
        />
        <UInput placeholder="Search runtime resources…" icon="i-material-symbols-search" class="flex-1" />
        <UButton icon="i-material-symbols-tune-outline" color="neutral" variant="outline">Filter</UButton>
      </UFieldGroup>
    </GallerySection>
  </div>
</template>
