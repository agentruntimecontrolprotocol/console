<script setup lang="ts">
const loginFields = [
  {
    name: 'email',
    type: 'email',
    label: 'Agent identity',
    placeholder: 'agent@runtime.io',
    required: true,
  },
  {
    name: 'password',
    type: 'password',
    label: 'Secret key',
    placeholder: '••••••••',
    required: true,
  },
]

const registerFields = [
  {
    name: 'handle',
    type: 'text',
    label: 'Agent handle',
    placeholder: 'my-agent',
    required: true,
  },
  {
    name: 'email',
    type: 'email',
    label: 'Contact email',
    placeholder: 'ops@runtime.io',
    required: true,
  },
  {
    name: 'password',
    type: 'password',
    label: 'Secret key',
    placeholder: '••••••••',
    required: true,
  },
  {
    name: 'terms',
    type: 'checkbox',
    label: 'I agree to the runtime usage policy',
    required: true,
  },
]

const otpFields = [
  {
    name: 'otp',
    type: 'otp',
    label: 'Session verification code',
  },
]

const loginProviders = [
  {
    label: 'Continue with GitHub',
    icon: 'i-material-symbols-code',
    color: 'neutral' as const,
    variant: 'subtle' as const,
  },
  {
    label: 'Continue with SSO',
    icon: 'i-material-symbols-key-outline',
    color: 'neutral' as const,
    variant: 'subtle' as const,
  },
]

const loginState = ref({ email: '', password: '' })
const registerState = ref({ handle: '', email: '', password: '', terms: false })
const otpState = ref({ otp: '' })
const loadingLogin = ref(false)

function handleLogin() {
  loadingLogin.value = true
  setTimeout(() => { loadingLogin.value = false }, 1500)
}
</script>

<template>
  <div class="flex flex-col gap-8">
    <GallerySection title="Login form">
      <div class="w-full max-w-sm">
        <UAuthForm
          icon="i-material-symbols-manage-accounts-outline"
          title="Sign in to ARCP"
          description="Authenticate to access the agent runtime control plane."
          :fields="loginFields"
          :providers="loginProviders"
          :submit="{ label: 'Sign in', block: true }"
          :loading="loadingLogin"
          @submit="handleLogin"
        />
      </div>
    </GallerySection>

    <GallerySection title="Registration form">
      <div class="w-full max-w-sm">
        <UAuthForm
          icon="i-material-symbols-robot-2-outline"
          title="Register an agent"
          description="Create a new agent identity in the runtime."
          :fields="registerFields"
          :submit="{ label: 'Create agent', block: true, color: 'primary' }"
          separator="or sign in instead"
        />
      </div>
    </GallerySection>

    <GallerySection title="OTP / session verification">
      <div class="w-full max-w-sm">
        <UAuthForm
          icon="i-material-symbols-lock-outline"
          title="Verify your session"
          description="Enter the 6-digit code sent to your registered address."
          :fields="otpFields"
          :submit="{ label: 'Verify', block: true, color: 'success' }"
        />
      </div>
    </GallerySection>

    <GallerySection title="Loading state">
      <div class="w-full max-w-sm">
        <UAuthForm
          icon="i-material-symbols-sync-outline"
          title="Connecting to runtime"
          description="Establishing a secure lease with the ARCP gateway…"
          :fields="loginFields"
          :submit="{ label: 'Connecting…', block: true }"
          loading
        />
      </div>
    </GallerySection>

    <GallerySection title="Disabled state">
      <div class="w-full max-w-sm">
        <UAuthForm
          icon="i-material-symbols-block-outline"
          title="Runtime unavailable"
          description="Authentication is temporarily disabled while the runtime is in maintenance mode."
          :fields="loginFields"
          :submit="{ label: 'Sign in', block: true }"
          disabled
        />
      </div>
    </GallerySection>
  </div>
</template>
