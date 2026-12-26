import type { Meta, StoryObj } from "@storybook/react";
import { FormControlLayout } from "./FormControlLayout";
import { Switch } from "../Switch/Switch";
import { Label } from "../Label/Label";
import { TextField } from "../TextField/TextField";
import { NumberInput } from "../NumberInput/NumberInput";
import { Dropdown } from "../Dropdown/Dropdown";
import { Badge } from "../Badge/Badge";
import { Button } from "../Button/Button";
import { Group } from "../Group/Group";
import { Stack } from "../Stack/Stack";
import { Heading } from "../Heading/Heading";
import { Text } from "../Text/Text";
import { Link } from "../Link/Link";

const meta: Meta<typeof FormControlLayout> = {
  title: "UI-Kit/FormControlLayout",
  component: FormControlLayout,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "A layout component used to correctly position form inputs alongside their labels.\n\n**When to use this:**\nTypically, you should use `FormControlWrapper` instead, which uses this component under the hood to handle layout automatically.\n\nHowever, this component is useful when you need to align standalone inputs (like a `Switch` or `Checkbox` without a label) so they perfectly match the spacing and alignment of your other form fields in a `side-by-side` layout.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    formLayout: {
      control: "radio",
      options: ["stacked", "side-by-side"],
    },
    labelSize: {
      control: "radio",
      options: ["default", "small"],
      description: "Dictates the physical width of the left column.",
    },
    children: {
      table: { disable: true },
    },
    leftSection: {
      table: { disable: true },
    },
  },
};

export default meta;
type Story = StoryObj<typeof FormControlLayout>;

/**
 * The Default layout demonstrates wrapping a standalone primitive without a Label.
 * In a stacked layout, an omitted leftSection naturally results in no structural padding.
 */
export const Default: Story = {
  args: {
    formLayout: "stacked",
    labelSize: "default",
    leftSection: (
      <div
        style={{ padding: 8, border: "1px dashed #ccc", background: "#fafafa" }}
      >
        Left Section Boundary
      </div>
    ),
    children: <Switch label="Input area content" />,
  },
};

/**
 * Demonstrates the stacked layout without a left section.
 * The input should natively pull flush to the top left since there is no left column.
 */
export const StackedLayout: Story = {
  args: {
    formLayout: "stacked",
    labelSize: "default",
    children: <Switch label="Flush stacked switch" />,
  },
};

/**
 * Demonstrates how a naked boolean primitive perfectly aligns in a side-by-side layout
 * by utilizing the layout wrapper. The left column maintains its precise design system width
 * even when `leftSection` is undefined, forcing the component into the correct form column!
 */
export const SideBySideLayout: Story = {
  args: {
    formLayout: "side-by-side",
    labelSize: "default",
    children: <Switch label="Offset switch aligning with grid" />,
  },
};

/**
 * A real Label (not a placeholder) in a stacked layout, at `labelSize="default"`. Even
 * though the label sits above the field rather than beside it, its own column still caps
 * to the design system's stacked-layout width (224px) rather than stretching to the full
 * container — long label text wraps instead of spanning edge-to-edge.
 */
export const StackedLayoutWithLabelDefault: Story = {
  args: {
    formLayout: "stacked",
    labelSize: "default",
    leftSection: (
      <Label labelSize="default">
        A fairly long label to show the stacked-layout width cap in action
      </Label>
    ),
    children: <Switch label="Input area content" />,
  },
};

/**
 * Same as above, at `labelSize="small"` — the stacked-layout width cap is narrower (80px).
 */
export const StackedLayoutWithLabelSmall: Story = {
  args: {
    formLayout: "stacked",
    labelSize: "small",
    leftSection: (
      <Label labelSize="small">
        A fairly long label to show the stacked-layout width cap in action
      </Label>
    ),
    children: <Switch label="Input area content" />,
  },
};

/**
 * Fields stacked directly one after another are spaced automatically. The space above each field
 * comes from that field's own `top-bottom-margin` token. No wrapper or spacer is needed, and the
 * last field adds no space below itself.
 */
export const StackedFieldSpacing: Story = {
  render: () => (
    <div style={{ maxWidth: 400 }}>
      <TextField label="Name" placeholder="Jane Doe" />
      <Dropdown
        label="Role"
        placeholder="Choose a role"
        data={["Admin", "Editor", "Viewer"]}
      />
      <NumberInput label="Seats" placeholder="1" />
    </div>
  ),
};

const trashIcon = (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M3 6h18" />
    <path d="M8 6V4h8v2" />
    <path d="M19 6l-1 14H6L5 6" />
  </svg>
);

/**
 * A field inside a row the consumer builds, beside a badge and a button, gets no outer margin, so
 * it lines up with them. The space between rows comes from the consumer's own layout, here a
 * `Stack` gap.
 */
export const FieldsInComposedRows: Story = {
  render: () => (
    <Stack style={{ maxWidth: 480 }}>
      <Heading order={5}>Labels</Heading>
      <Text>Each label appears on the record in the order shown.</Text>
      <Stack>
        {["Priority", "Owner", "Due date"].map((value, index) => (
          <Group key={value} wrap="nowrap">
            <Badge>{index + 1}</Badge>
            <div style={{ flex: 1 }}>
              <TextField
                aria-label={`Label ${index + 1}`}
                defaultValue={value}
              />
            </div>
            <Button
              variant="text"
              icon={trashIcon}
              aria-label={`Remove label ${index + 1}`}
            />
          </Group>
        ))}
      </Stack>
      <Link href="#">Add a label</Link>
    </Stack>
  ),
};
