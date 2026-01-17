import React from 'react'
import Component from './SeasonCodeSelect'

export default {
  title: 'Components/SeasonCodeSelect',
  component: Component,
}

const Template = (args) => <div style={width: 320}><Component {...args} /></div>

export const Default = Template.bind({});
Default.args = {
  value: '',
  onChange: (e) => { console.log('SeasonCodeSelect changed', e.target.value) }
};
