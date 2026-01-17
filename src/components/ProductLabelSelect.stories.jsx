import React from 'react'
import Component from './ProductLabelSelect'

export default {
  title: 'Components/ProductLabelSelect',
  component: Component,
}

const Template = (args) => <div style={width: 320}><Component {...args} /></div>

export const Default = Template.bind({});
Default.args = {
  value: '',
  onChange: (e) => { console.log('ProductLabelSelect changed', e.target.value) }
};
