<script setup lang="ts">
const iconItems = [
  'i-material-symbols-lan-outline',
  'i-material-symbols-smart-toy-outline',
  'i-material-symbols-memory-outline',
  'i-material-symbols-hub-outline',
  'i-material-symbols-terminal-outline',
  'i-material-symbols-cloud-outline',
]

const avatarItems = [
  { src: 'https://api.dicebear.com/9.x/identicon/svg?seed=arcp-agent', alt: 'ARCP Agent' },
  { src: 'https://api.dicebear.com/9.x/identicon/svg?seed=session-runtime', alt: 'Session Runtime' },
  { src: 'https://api.dicebear.com/9.x/identicon/svg?seed=job-scheduler', alt: 'Job Scheduler' },
  { src: 'https://api.dicebear.com/9.x/identicon/svg?seed=event-bus', alt: 'Event Bus' },
  { src: 'https://api.dicebear.com/9.x/identicon/svg?seed=trace-collector', alt: 'Trace Collector' },
  { src: 'https://api.dicebear.com/9.x/identicon/svg?seed=lease-manager', alt: 'Lease Manager' },
]

const marqueeItems = [
  'i-material-symbols-lan-outline',
  'i-material-symbols-smart-toy-outline',
  'i-material-symbols-memory-outline',
  'i-material-symbols-hub-outline',
  'i-material-symbols-terminal-outline',
  'i-material-symbols-cloud-outline',
  'i-material-symbols-rocket-launch-outline',
  'i-material-symbols-wifi-tethering-outline',
  'i-material-symbols-sensors-outline',
  'i-material-symbols-dns-outline',
]
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="With title (icons)">
      <UPageLogos
        title="Runtimes that power the ARCP ecosystem"
        :items="iconItems"
      />
    </GallerySection>

    <GallerySection title="With title (avatars)">
      <UPageLogos
        title="Trusted by agents across the platform"
        :items="avatarItems"
      />
    </GallerySection>

    <GallerySection title="Marquee (scrolling icons)">
      <UPageLogos
        title="Live integrations streaming events"
        :items="marqueeItems"
        :marquee="true"
      />
    </GallerySection>

    <GallerySection title="Marquee with speed control">
      <UPageLogos
        title="Active job runtimes"
        :items="marqueeItems"
        :marquee="{ speed: 20, pauseOnHover: true }"
      />
    </GallerySection>

    <GallerySection title="No title (icons only)">
      <UPageLogos :items="iconItems" />
    </GallerySection>

    <GallerySection title="Custom slot content">
      <UPageLogos title="Supported agent runtimes">
        <UBadge
          v-for="label in ['ARCP Core', 'Session', 'Job', 'Lease', 'Trace', 'Event']"
          :key="label"
          color="neutral"
          variant="outline"
          size="lg"
        >{{ label }}</UBadge>
      </UPageLogos>
    </GallerySection>
  </div>
</template>
