import type { Meta, StoryObj } from '@storybook/vue3'

const colors = ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral']
const variants = ['solid', 'outline', 'soft', 'subtle']

const meta = {
  title: 'Feedback/Alert',
  tags: ['autodocs'],
  argTypes: {
    color: { control: 'select', options: colors },
    variant: { control: 'select', options: variants },
    title: { control: 'text' },
    description: { control: 'text' },
    icon: { control: 'text' },
  },
  args: {
    color: 'info',
    variant: 'soft',
    title: 'Heads up',
    description: 'The ARCP runtime negotiated v1.1 features for this session.',
    icon: 'i-material-symbols-info-outline',
  },
  render: (args: Record<string, unknown>) => ({
    setup: () => ({ args }),
    template: `<UAlert v-bind="args" class="max-w-md" />`,
  }),
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Colors: Story = {
  render: () => ({
    setup: () => ({ colors }),
    template: `
      <div class="flex w-md max-w-full flex-col gap-3">
        <UAlert
          v-for="c in colors"
          :key="c"
          :color="c"
          variant="soft"
          :title="c"
          description="Session event delivered."
          icon="i-material-symbols-notifications-outline"
          class="capitalize"
        />
      </div>`,
  }),
}

export const Variants: Story = {
  render: () => ({
    setup: () => ({ variants }),
    template: `
      <div class="flex w-md max-w-full flex-col gap-3">
        <UAlert
          v-for="v in variants"
          :key="v"
          color="primary"
          :variant="v"
          :title="v"
          description="Job accepted by the runtime."
          icon="i-material-symbols-check-circle-outline"
          class="capitalize"
        />
      </div>`,
  }),
}
