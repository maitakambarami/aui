import { html } from 'lit';
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import './button';
const meta: Meta = { title: 'Components/Atoms/Button', component: 'aui-button', argTypes: { variant: { control: 'select', options: ['primary', 'secondary', 'danger'] }, disabled: { control: 'boolean' } } };
export default meta;
type Story = StoryObj;
export const Primary: Story = { args: { variant: 'primary', disabled: false }, render: (args) => html`<aui-button variant=${args.variant} ?disabled=${args.disabled}>Get started</aui-button>` };
export const Variants: Story = { render: () => html`<aui-button>Primary</aui-button> <aui-button variant="secondary">Secondary</aui-button> <aui-button variant="danger">Danger</aui-button>` };
