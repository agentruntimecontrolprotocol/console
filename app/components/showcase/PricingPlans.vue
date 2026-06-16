<script setup lang="ts">
const variants = ['solid', 'outline', 'soft', 'subtle'] as const

const starterPlan = {
  title: 'Developer',
  description: 'For individuals building on the ARCP runtime.',
  price: 'Free',
  features: [
    { title: '1 active agent session', icon: 'i-material-symbols-check-circle-outline' },
    { title: '10 k runtime events / mo', icon: 'i-material-symbols-check-circle-outline' },
    { title: 'Community support', icon: 'i-material-symbols-check-circle-outline' },
  ],
  button: { label: 'Get started', color: 'neutral' as const, variant: 'outline' as const, block: true },
  terms: 'No credit card required.',
}

const proPlan = {
  title: 'Pro',
  description: 'For teams running production agent workloads.',
  badge: 'Most popular',
  price: '$149',
  discount: '$199',
  billingCycle: '/ month',
  billingPeriod: 'billed annually',
  highlight: true,
  scale: true,
  features: [
    { title: '20 concurrent agent sessions', icon: 'i-material-symbols-check-circle-outline' },
    { title: '5 M runtime events / mo', icon: 'i-material-symbols-check-circle-outline' },
    { title: 'Lease renewal & trace export', icon: 'i-material-symbols-check-circle-outline' },
    { title: 'Priority support', icon: 'i-material-symbols-check-circle-outline' },
  ],
  button: { label: 'Start free trial', color: 'primary' as const, block: true },
  terms: '14-day free trial, cancel anytime.',
}

const enterprisePlan = {
  title: 'Enterprise',
  description: 'Custom runtimes, SLAs, and dedicated infrastructure.',
  price: 'Custom',
  features: [
    { title: 'Unlimited agent sessions', icon: 'i-material-symbols-check-circle-outline' },
    { title: 'Unlimited runtime events', icon: 'i-material-symbols-check-circle-outline' },
    { title: 'Custom job scheduling', icon: 'i-material-symbols-check-circle-outline' },
    { title: 'Dedicated support & SLA', icon: 'i-material-symbols-check-circle-outline' },
  ],
  button: { label: 'Contact sales', color: 'neutral' as const, variant: 'outline' as const, block: true },
  terms: 'Tailored to your team\'s needs.',
}

const horizontalPlan = {
  title: 'Runtime Scale',
  description: 'Full-featured plan for organizations running large-scale agent fleets with advanced trace and lease management.',
  price: '$499',
  billingCycle: '/ month',
  billingPeriod: 'billed annually',
  orientation: 'horizontal' as const,
  highlight: true,
  features: [
    { title: 'Unlimited concurrent sessions' },
    { title: 'Custom job lease policies' },
    { title: 'Distributed trace export' },
    { title: 'Multi-region runtime deployment' },
    { title: 'Audit log & compliance reports' },
    { title: 'Dedicated account manager' },
  ],
  button: { label: 'Contact sales', color: 'primary' as const, block: true },
  tagline: 'Power your entire agent fleet.',
  terms: 'Custom contract available.',
}
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Default (3-column, horizontal orientation)">
      <UPricingPlans
        :plans="[starterPlan, proPlan, enterprisePlan]"
        :scale="true"
        class="w-full"
      />
    </GallerySection>

    <GallerySection title="Variants">
      <div v-for="v in variants" :key="v" class="w-full">
        <p class="text-muted text-xs font-medium capitalize mb-3">{{ v }}</p>
        <UPricingPlans
          :plans="[
            { ...starterPlan, variant: v },
            { ...proPlan, variant: v, scale: false, highlight: false },
            { ...enterprisePlan, variant: v },
          ]"
          class="w-full"
        />
      </div>
    </GallerySection>

    <GallerySection title="Compact layout">
      <UPricingPlans
        :plans="[starterPlan, proPlan, enterprisePlan]"
        :compact="true"
        class="w-full"
      />
    </GallerySection>

    <GallerySection title="Horizontal single plan">
      <UPricingPlan v-bind="horizontalPlan" class="w-full max-w-3xl" />
    </GallerySection>

    <GallerySection title="Vertical orientation">
      <UPricingPlans
        orientation="vertical"
        :plans="[starterPlan, proPlan, enterprisePlan]"
        class="w-full max-w-sm"
      />
    </GallerySection>
  </div>
</template>
