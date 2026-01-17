import React from 'react'
import Component from './SeasonalitySelect'

export default {
  title: 'Components/SeasonalitySelect',
  component: Component,
}

const Template = (args) => <div style={width: 320}><Component {...args} /></div>

export const Default = Template.bind({});
Default.args = {
  value: '',
  onChange: (e) => { console.log('SeasonalitySelect changed', e.target.value) }
};
