<script setup lang="ts">
const nav = [
  { label: 'Overview', icon: 'i-material-symbols-dashboard-outline', to: '/' },
  { label: 'Jobs', icon: 'i-material-symbols-list-alt-outline', to: '/jobs' },
  { label: 'Agents', icon: 'i-material-symbols-robot-2-outline', to: '/agents' },
  { label: 'Components', icon: 'i-material-symbols-widgets-outline', to: '/components' },
  { label: 'Settings', icon: 'i-material-symbols-settings-outline', to: '/settings' },
]

const colorMode = useColorMode()
const isDark = computed({
  get: () => colorMode.value === 'dark',
  set: (value) => {
    colorMode.preference = value ? 'dark' : 'light'
  },
})
</script>

<template>
  <div class="flex min-h-screen bg-default text-default">
    <!-- Sidebar -->
    <aside
      class="hidden w-60 shrink-0 flex-col border-r border-default bg-elevated/50 p-4 sm:flex"
    >
      <NuxtLink to="/" class="mb-6 flex items-center gap-2 px-2">
        <UIcon name="i-material-symbols-hub-outline" class="size-6 text-primary" />
        <span class="text-lg font-semibold tracking-tight">ARCP Console</span>
      </NuxtLink>

      <nav class="flex flex-col gap-1">
        <NuxtLink
          v-for="item in nav"
          :key="item.to"
          :to="item.to"
          class="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-elevated hover:text-default"
          active-class="bg-primary/10 text-primary hover:bg-primary/10 hover:text-primary"
        >
          <UIcon :name="item.icon" class="size-5" />
          {{ item.label }}
        </NuxtLink>
      </nav>
    </aside>

    <!-- Main column -->
    <div class="flex min-w-0 flex-1 flex-col">
      <header
        class="flex h-14 items-center justify-between border-b border-default px-4 sm:px-6"
      >
        <div class="flex items-center gap-2 text-sm text-muted">
          <UIcon name="i-material-symbols-cloud-outline" class="size-4" />
          <span>{{ $config.public.arcpServerUrl }}</span>
        </div>
        <div class="flex items-center gap-1">
          <ClientOnly>
            <UButton
              :icon="
                isDark
                  ? 'i-material-symbols-light-mode-outline'
                  : 'i-material-symbols-dark-mode-outline'
              "
              color="neutral"
              variant="ghost"
              :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
              @click="isDark = !isDark"
            />
            <template #fallback>
              <div class="size-8" />
            </template>
          </ClientOnly>
          <UButton
            icon="i-material-symbols-code"
            color="neutral"
            variant="ghost"
            to="https://github.com/agentruntimecontrolprotocol"
            target="_blank"
            aria-label="ARCP on GitHub"
          />
        </div>
      </header>

      <main class="flex-1 overflow-y-auto p-4 sm:p-6">
        <slot />
      </main>
    </div>
  </div>
</template>
