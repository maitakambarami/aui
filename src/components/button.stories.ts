import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import './button';
const meta: Meta = { title: 'Components/Atoms/Button', component: 'mui-button', argTypes: { variant: { control: 'select', options: ['primary', 'secondary', 'danger'] }, disabled: { control: 'boolean' } } };
export default meta;
type Story = StoryObj;
export const Primary: Story = { args: { variant: 'primary', disabled: false }, render: (args) => html`<mui-button variant=${args.variant} ?disabled=${args.disabled}>Get started</mui-button>` };
export const Variants: Story = { render: () => html`<mui-button>Primary</mui-button> <mui-button variant="secondary">Secondary</mui-button> <mui-button variant="danger">Danger</mui-button>` };
