<script setup lang="ts">
import { ref } from 'vue'

const colors = ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral'] as const
const variants = ['solid', 'outline', 'soft', 'subtle', 'ghost'] as const
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const

const basicPage = ref(3)
const colorPage = ref(1)
const variantPage = ref(1)
const sizePage = ref(1)
const edgesPage = ref(5)
const noControlsPage = ref(2)
const realisticPage = ref(1)
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Default">
      <UPagination
        v-model:page="basicPage"
        :total="120"
        :items-per-page="10"
      />
    </GallerySection>

    <GallerySection title="Colors">
      <div class="flex flex-col gap-4">
        <div v-for="c in colors" :key="c" class="flex items-center gap-4">
          <span class="w-20 text-sm text-right text-[var(--ui-text-muted)] capitalize">{{ c }}</span>
          <UPagination
            v-model:page="colorPage"
            :total="50"
            :items-per-page="10"
            :active-color="c"
          />
        </div>
      </div>
    </GallerySection>

    <GallerySection title="Active Variants">
      <div class="flex flex-col gap-4">
        <div v-for="v in variants" :key="v" class="flex items-center gap-4">
          <span class="w-20 text-sm text-right text-[var(--ui-text-muted)] capitalize">{{ v }}</span>
          <UPagination
            v-model:page="variantPage"
            :total="50"
            :items-per-page="10"
            :active-variant="v"
          />
        </div>
      </div>
    </GallerySection>

    <GallerySection title="Sizes">
      <div class="flex flex-col gap-4">
        <div v-for="s in sizes" :key="s" class="flex items-center gap-4">
          <span class="w-8 text-sm text-right text-[var(--ui-text-muted)]">{{ s }}</span>
          <UPagination
            v-model:page="sizePage"
            :total="50"
            :items-per-page="10"
            :size="s"
          />
        </div>
      </div>
    </GallerySection>

    <GallerySection title="Show Edges">
      <UPagination
        v-model:page="edgesPage"
        :total="200"
        :items-per-page="10"
        :sibling-count="1"
        show-edges
      />
    </GallerySection>

    <GallerySection title="Without Controls">
      <UPagination
        v-model:page="noControlsPage"
        :total="50"
        :items-per-page="10"
        :show-controls="false"
      />
    </GallerySection>

    <GallerySection title="Disabled">
      <UPagination
        :page="3"
        :total="80"
        :items-per-page="10"
        disabled
      />
    </GallerySection>

    <GallerySection title="Agent Trace Viewer">
      <div class="flex flex-col gap-3 w-full max-w-lg">
        <div class="flex items-center justify-between text-sm text-[var(--ui-text-muted)]">
          <span>Showing events {{ (realisticPage - 1) * 20 + 1 }}–{{ Math.min(realisticPage * 20, 340) }} of 340 trace spans</span>
          <UBadge color="info" variant="soft" label="Live session" />
        </div>
        <div class="border border-[var(--ui-border)] rounded-lg divide-y divide-[var(--ui-border)]">
          <div
            v-for="i in 5"
            :key="i"
            class="flex items-center gap-3 px-4 py-2.5 text-sm"
          >
            <UIcon name="i-material-symbols-bolt-outline" class="text-[var(--ui-color-warning-400)] shrink-0" />
            <span class="font-mono text-xs text-[var(--ui-text-muted)]">span-{{ ((realisticPage - 1) * 5 + i).toString().padStart(4, '0') }}</span>
            <span class="truncate">agent.runtime.{{ ['invoke', 'lease.renew', 'event.emit', 'session.ping', 'job.complete'][i - 1] }}</span>
            <span class="ml-auto text-[var(--ui-text-muted)]">{{ (Math.random() * 80 + 5).toFixed(1) }}ms</span>
          </div>
        </div>
        <div class="flex justify-center">
          <UPagination
            v-model:page="realisticPage"
            :total="340"
            :items-per-page="20"
            :sibling-count="1"
            show-edges
            active-color="primary"
          />
        </div>
      </div>
    </GallerySection>
  </div>
</template>
