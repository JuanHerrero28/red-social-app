import Message from '@/components/messages/Message';
import type { Meta, StoryObj } from '@storybook/react';

const meta = {
    title: 'Messages/message',
    component: Message,
    parameters: {
      
      layout: 'centered',
    },
   
    tags: ['autodocs'],

  } satisfies Meta<typeof Message>;

export default meta;
type Story = StoryObj<typeof meta>;


export const Primary: Story = {
  args: {
    message: {message: 'esto es un mensaje de prueba', name: 'anakin Skywalker', username: 'anakin'},
}

};