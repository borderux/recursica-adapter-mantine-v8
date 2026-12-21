import type { Meta, StoryObj } from "@storybook/react";
import { Toast } from "./Toast";
import { Button } from "../Button";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type ToastStoryArgs = Record<string, any>;

const meta = {
  title: "UI-Kit/Toast",
  component: Toast,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The `Toast` component is a standalone visual component wrapping Mantine's `Notification`. Note that this component is visually decoupled from `@mantine/notifications` and is meant to be used when you need to render a static or manually-controlled notification panel. If you need dynamic notification popups, you should use `@mantine/notifications` and configure its provider to use our styles.",
      },
    },
  },
  argTypes: {
    title: {
      control: "text",
      description: "Title displayed above the message body",
    },
    children: {
      control: "text",
      description: "Main notification message",
    },
    withCloseButton: {
      control: "boolean",
      description: "Whether the close button is visible",
    },
  },
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

// Static stories lock down the Toast's main axes: an icon (WithIcon) and the action slot,
// with a short message (WithAction) and with a title and a long message
// (WithActionLongMessage), which checks the action stays level with the close button.

export const Default: Story = {
  args: {
    variant: "default",
    title: "Update Available",
    children:
      "A new version of the application is available to download. Please restart your browser to apply the latest security patches and feature updates. If you ignore this message, the update will automatically install during your next session.",
    withCloseButton: true,
  },
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  render: ({ withLayer, layer, ...args }: ToastStoryArgs) => {
    return <Toast {...args} />;
  },
};

export const WithIcon: Story = {
  args: {
    variant: "default",
    title: "Action Required",
    children:
      "You must complete your profile setup before accessing this feature.",
    icon: "⚠️",
  },
  parameters: {
    controls: { disable: true },
  },
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  render: ({ withLayer, layer, ...args }: ToastStoryArgs) => {
    return <Toast {...args} />;
  },
};

export const WithAction: Story = {
  args: {
    variant: "default",
    children: "A new version is available.",
    action: (
      <Button variant="text" size="small">
        Upgrade
      </Button>
    ),
    withCloseButton: true,
  },
  parameters: {
    controls: { disable: true },
  },
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  render: ({ withLayer, layer, ...args }: ToastStoryArgs) => {
    return <Toast {...args} />;
  },
};

export const WithActionLongMessage: Story = {
  args: {
    variant: "default",
    title: "Update Available",
    children:
      "A new version of the application is available to download. Please restart your browser to apply the latest security patches and feature updates. If you ignore this message, the update will automatically install during your next session.",
    action: (
      <Button variant="text" size="small">
        Upgrade
      </Button>
    ),
    withCloseButton: true,
  },
  parameters: {
    controls: { disable: true },
  },
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  render: ({ withLayer, layer, ...args }: ToastStoryArgs) => {
    return <Toast {...args} />;
  },
};
