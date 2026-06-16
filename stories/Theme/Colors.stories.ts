import type { Meta, StoryObj } from '@storybook/vue3'

const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]
const scales = [
  { name: 'motif-blue', label: 'Primary' },
  { name: 'motif-gray', label: 'Neutral' },
  { name: 'motif-green', label: 'Success' },
  { name: 'motif-aqua', label: 'Info / Secondary' },
  { name: 'motif-amber', label: 'Warning' },
  { name: 'motif-red', label: 'Error' },
]

const meta = {
  title: 'Theme/Colors',
  parameters: { layout: 'fullscreen' },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Palette: Story = {
  render: () => ({
    setup: () => ({ shades, scales }),
    template: `
      <div class="bg-default p-8 text-default">
        <h1 class="mb-1 text-xl font-semibold">Motif palette</h1>
        <p class="mb-6 text-sm text-muted">UniFi design tokens mapped onto Nuxt UI color aliases.</p>
        <div class="flex flex-col gap-5">
          <div v-for="scale in scales" :key="scale.name">
            <div class="mb-1.5 text-sm font-medium">{{ scale.label }} <span class="text-muted">— {{ scale.name }}</span></div>
            <div class="flex overflow-hidden rounded-md">
              <div
                v-for="s in shades"
                :key="s"
                class="flex h-14 flex-1 items-end justify-center pb-1 text-[10px] font-medium"
                :class="s >= 500 ? 'text-white/90' : 'text-black/60'"
                :style="{ backgroundColor: 'var(--color-' + scale.name + '-' + s + ')' }"
              >{{ s }}</div>
            </div>
          </div>
        </div>
      </div>`,
  }),
}

export const Semantics: Story = {
  render: () => ({
    template: `
      <div class="bg-default p-8 text-default">
        <h1 class="mb-6 text-xl font-semibold">Semantic surfaces &amp; text</h1>
        <div class="grid max-w-2xl grid-cols-2 gap-4">
          <div class="rounded-md bg-default p-4 ring ring-default">bg-default / ring-default</div>
          <div class="rounded-md bg-muted p-4 ring ring-default">bg-muted</div>
          <div class="rounded-md bg-elevated p-4 ring ring-default">bg-elevated</div>
          <div class="rounded-md bg-accented p-4 ring ring-default">bg-accented</div>
          <div class="rounded-md bg-inverted p-4 text-inverted">bg-inverted / text-inverted</div>
          <div class="rounded-md p-4 ring ring-default">
            <p class="text-highlighted">text-highlighted</p>
            <p class="text-default">text-default</p>
            <p class="text-muted">text-muted</p>
            <p class="text-dimmed">text-dimmed</p>
          </div>
        </div>
      </div>`,
  }),
}
