import React from 'react'
import Component from './OptionSelect'

export default {
  title: 'Components/OptionSelect',
  component: Component,
}

const Template = (args) => <div style={width: 320}><Component {...args} /></div>

export const Default = Template.bind({});
Default.args = {
  value: '',
  onChange: (e) => { console.log('OptionSelect changed', e.target.value) }
};
