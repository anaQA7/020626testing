import type { Meta, StoryObj } from "@storybook/react";
import Test from "@/components/Test";

const meta = {
  title: "Components/Test",
  component: Test,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    headers: {
      control: { type: "object" },
      description: "Array of header texts to display",
    },
    className: {
      control: { type: "text" },
      description: "Custom className for the container",
    },
  },
} satisfies Meta<typeof Test>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default Test component with standard headers.
 * Shows the component with its default header configuration.
 */
export const Default: Story = {
  args: {
    headers: ["Header 1", "Header 1", "Header 1"],
  },
};

/**
 * Test component with custom header texts.
 * Demonstrates the component with meaningful, varied header content.
 */
export const CustomHeaders: Story = {
  args: {
    headers: ["Welcome", "To Our Site", "Get Started"],
  },
};

/**
 * Test component displaying a single header.
 * Shows how the component behaves with minimal content.
 */
export const SingleHeader: Story = {
  args: {
    headers: ["Main Title"],
  },
};
