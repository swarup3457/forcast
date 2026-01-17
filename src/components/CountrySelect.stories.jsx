import React from 'react'
import Component from './CountrySelect'

export default {
  title: 'Components/CountrySelect',
  component: Component,
}

const Template = (args) => <div style={width: 320}><Component {...args} /></div>

export const Default = Template.bind({});
Default.args = {
  value: '',
  onChange: (e) => { console.log('CountrySelect changed', e.target.value) }
};
