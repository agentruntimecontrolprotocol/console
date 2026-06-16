<script setup lang="ts">
const variants = ['solid', 'outline', 'soft', 'subtle'] as const

const freePlanFeatures = [
  { title: '1 active agent', icon: 'i-material-symbols-check-circle-outline' },
  { title: '5 concurrent sessions', icon: 'i-material-symbols-check-circle-outline' },
  { title: '10k events / month', icon: 'i-material-symbols-check-circle-outline' },
  { title: 'Community support', icon: 'i-material-symbols-check-circle-outline' },
]

const proPlanFeatures = [
  { title: 'Unlimited agents', icon: 'i-material-symbols-check-circle-outline' },
  { title: 'Unlimited sessions', icon: 'i-material-symbols-check-circle-outline' },
  { title: '5M events / month', icon: 'i-material-symbols-check-circle-outline' },
  { title: 'Trace & replay tooling', icon: 'i-material-symbols-check-circle-outline' },
  { title: 'Lease auto-renewal', icon: 'i-material-symbols-check-circle-outline' },
  { title: 'Priority support', icon: 'i-material-symbols-check-circle-outline' },
]

const enterprisePlanFeatures = [
  { title: 'Custom runtime quotas', icon: 'i-material-symbols-check-circle-outline' },
  { title: 'Dedicated job scheduler', icon: 'i-material-symbols-check-circle-outline' },
  { title: 'Unlimited event volume', icon: 'i-material-symbols-check-circle-outline' },
  { title: 'SSO & audit logs', icon: 'i-material-symbols-check-circle-outline' },
  { title: 'SLA guarantee', icon: 'i-material-symbols-check-circle-outline' },
  { title: 'Dedicated support channel', icon: 'i-material-symbols-check-circle-outline' },
]
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Variants">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
        <UPricingPlan
          v-for="v in variants"
          :key="v"
          :variant="v"
          :title="v"
          description="Agent runtime plan."
          price="$49"
          billing-cycle="/month"
          :button="{ label: 'Get started', color: 'primary' }"
          class="capitalize"
        />
      </div>
    </GallerySection>

    <GallerySection title="Highlighted & Scaled">
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full items-center">
        <UPricingPlan
          title="Free"
          description="Explore the ARCP runtime at no cost."
          price="$0"
          billing-cycle="/month"
          :features="freePlanFeatures"
          :button="{ label: 'Start free', color: 'neutral', variant: 'outline' }"
          terms="No credit card required"
        />

        <UPricingPlan
          title="Pro"
          description="Full access to the ARCP agent runtime."
          price="$49"
          billing-cycle="/month"
          billing-period="billed annually"
          :features="proPlanFeatures"
          :button="{ label: 'Upgrade to Pro', color: 'primary' }"
          badge="Most popular"
          terms="Cancel any time"
          highlight
          scale
        />

        <UPricingPlan
          title="Enterprise"
          description="Dedicated runtime infrastructure for teams."
          price="Custom"
          :features="enterprisePlanFeatures"
          :button="{ label: 'Contact sales', color: 'neutral', variant: 'outline' }"
          terms="Volume discounts available"
        />
      </div>
    </GallerySection>

    <GallerySection title="With Discount">
      <div class="max-w-sm w-full">
        <UPricingPlan
          title="Pro — Annual"
          description="Save 30% by committing to an annual ARCP runtime subscription."
          price="$69"
          discount="$49"
          billing-cycle="/month"
          billing-period="billed annually"
          tagline="Save $240 per year"
          :features="proPlanFeatures"
          :button="{ label: 'Claim discount', color: 'primary', icon: 'i-material-symbols-bolt-outline' }"
          terms="Locked in for 12 months"
          highlight
        />
      </div>
    </GallerySection>

    <GallerySection title="Horizontal Layout">
      <div class="w-full">
        <UPricingPlan
          orientation="horizontal"
          title="Enterprise Runtime"
          description="Purpose-built for high-throughput agent workloads. Deploy across multiple regions with dedicated scheduling, unlimited leases, and 24/7 runtime observability."
          price="Custom"
          billing-period="tailored to your workload"
          :features="enterprisePlanFeatures"
          :button="{ label: 'Talk to our team', color: 'primary', icon: 'i-material-symbols-support-agent-outline', block: true }"
          tagline="Designed for production-grade agent pipelines"
          terms="SLA and compliance documentation available on request"
          variant="subtle"
        />
      </div>
    </GallerySection>
  </div>
</template>
