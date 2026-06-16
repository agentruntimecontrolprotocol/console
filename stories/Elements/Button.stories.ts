import type { Meta, StoryObj } from '@storybook/vue3'

const colors = ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral']
const variants = ['solid', 'outline', 'soft', 'subtle', 'ghost', 'link']
const sizes = ['xs', 'sm', 'md', 'lg', 'xl']

const meta = {
  title: 'Elements/Button',
  tags: ['autodocs'],
  argTypes: {
    color: { control: 'select', options: colors },
    variant: { control: 'select', options: variants },
    size: { control: 'select', options: sizes },
    label: { control: 'text' },
    icon: { control: 'text' },
    loading: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  args: {
    color: 'primary',
    variant: 'solid',
    size: 'md',
    label: 'Button',
    loading: false,
    disabled: false,
  },
  render: (args: Record<string, unknown>) => ({
    setup: () => ({ args }),
    template: `<UButton v-bind="args">{{ args.label }}</UButton>`,
  }),
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Colors: Story = {
  render: () => ({
    setup: () => ({ colors }),
    template: `
      <div class="flex flex-wrap items-center gap-3">
        <UButton v-for="c in colors" :key="c" :color="c" class="capitalize">{{ c }}</UButton>
      </div>`,
  }),
}
