import React from 'react'
import Component from './SubClassSelect'

export default {
  title: 'Components/SubClassSelect',
  component: Component,
}

const Template = (args) => <div style={width: 320}><Component {...args} /></div>

export const Default = Template.bind({});
Default.args = {
  value: '',
  onChange: (e) => { console.log('SubClassSelect changed', e.target.value) }
};
