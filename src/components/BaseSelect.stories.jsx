import React from 'react'
import BaseSelect from './BaseSelect'

export default {
  title: 'Components/BaseSelect',
  component: BaseSelect,
}

const Template = (args) => <div style={{ width: 320 }}><BaseSelect {...args} /></div>

export const Default = Template.bind({})
Default.args = {
  label: 'Select Option',
  value: '',
  options: [
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
    { value: 'option3', label: 'Option 3' },
  ],
}
