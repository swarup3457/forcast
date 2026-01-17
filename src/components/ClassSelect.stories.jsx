import React from 'react'
import Component from './ClassSelect'

export default {
  title: 'Components/ClassSelect',
  component: Component,
}

const Template = (args) => <div style={width: 320}><Component {...args} /></div>

export const Default = Template.bind({});
Default.args = {
  value: '',
  onChange: (e) => { console.log('ClassSelect changed', e.target.value) }
};
