import ExploreTrending from "@/components/explore/ExploreTrending";
import type { Meta, StoryObj } from "@storybook/react";

const meta = {
  title: "Explore/ExploreTrending",
  component: ExploreTrending,
  parameters: {
    layout: "centered",
  },

  tags: ["autodocs"],
} satisfies Meta<typeof ExploreTrending>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    hashes: [
      {
        hash: 'ViajarEnMoto', count: 8
      },
      {
        hash: 'TendenciasTech', count: 6
      },
      {
        hash: 'FrontendLife', count: 5
      },
      {
        hash: 'NaturalezaViva', count: 10
      },
      {
        hash: 'LecturasFavoritas', count: 6
      }
    ]
  },
};

export const MoreThan2: Story = {
  args: {
    hashes: [
      {
        hash: 'ViajarEnMoto', count: 8
      },
      {
        hash: 'TendenciasTech', count: 6
      },
      {
        hash: 'FrontendLife', count: 5
      },
      {
        hash: 'NaturalezaViva', count: 10
      },
      {
        hash: 'LecturasFavoritas', count: 6
      }
    ]
  },
};

export const Empty: Story = {
  args: {
    hashes: []
  },
};