import React from 'react'
import Component from './BrandSelect'

export default {
  title: 'Components/BrandSelect',
  component: Component,
}

const Template = (args) => <div style={width: 320}><Component {...args} /></div>

export const Default = Template.bind({});
Default.args = {
  value: '',
  onChange: (e) => { console.log('BrandSelect changed', e.target.value) }
};
