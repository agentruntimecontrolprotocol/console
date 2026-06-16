<script setup lang="ts">
const tiers = [
  {
    id: 'starter',
    title: 'Starter',
    description: 'For small teams running lightweight agents.',
    price: '$0',
    billingCycle: '/month',
    billingPeriod: 'Free forever',
    button: { label: 'Get started', color: 'neutral' as const, variant: 'outline' as const },
  },
  {
    id: 'pro',
    title: 'Pro',
    description: 'For teams scaling agent workloads in production.',
    price: '$49',
    billingCycle: '/month',
    billingPeriod: 'Billed annually',
    badge: 'Popular',
    highlight: true,
    button: { label: 'Start trial', color: 'primary' as const },
  },
  {
    id: 'enterprise',
    title: 'Enterprise',
    description: 'Custom runtimes, SLAs, and dedicated infrastructure.',
    price: 'Custom',
    billingCycle: '',
    billingPeriod: 'Contact us',
    button: { label: 'Talk to sales', color: 'neutral' as const, variant: 'outline' as const },
  },
]

const sections = [
  {
    id: 'runtime',
    title: 'Runtime',
    features: [
      {
        id: 'concurrent-agents',
        title: 'Concurrent agents',
        tiers: { starter: '5', pro: '50', enterprise: 'Unlimited' },
      },
      {
        id: 'session-duration',
        title: 'Max session duration',
        tiers: { starter: '15 min', pro: '4 hrs', enterprise: 'Unlimited' },
      },
      {
        id: 'lease-renewal',
        title: 'Lease auto-renewal',
        tiers: { starter: false, pro: true, enterprise: true },
      },
    ],
  },
  {
    id: 'observability',
    title: 'Observability',
    features: [
      {
        id: 'trace-retention',
        title: 'Trace retention',
        tiers: { starter: '7 days', pro: '90 days', enterprise: 'Custom' },
      },
      {
        id: 'event-streaming',
        title: 'Real-time event streaming',
        tiers: { starter: false, pro: true, enterprise: true },
      },
      {
        id: 'audit-log',
        title: 'Audit log export',
        tiers: { starter: false, pro: false, enterprise: true },
      },
    ],
  },
  {
    id: 'platform',
    title: 'Platform',
    features: [
      {
        id: 'sso',
        title: 'SSO / SAML',
        tiers: { starter: false, pro: false, enterprise: true },
      },
      {
        id: 'dedicated-infra',
        title: 'Dedicated infrastructure',
        tiers: { starter: false, pro: false, enterprise: true },
      },
      {
        id: 'sla',
        title: 'Uptime SLA',
        tiers: { starter: false, pro: '99.5%', enterprise: '99.9%' },
      },
    ],
  },
]
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Full feature comparison">
      <UPricingTable :tiers="tiers" :sections="sections" />
    </GallerySection>
  </div>
</template>
