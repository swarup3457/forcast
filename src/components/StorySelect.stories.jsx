import React from 'react'
import Component from './StorySelect'

export default {
  title: 'Components/StorySelect',
  component: Component,
}

const Template = (args) => <div style={width: 320}><Component {...args} /></div>

export const Default = Template.bind({});
Default.args = {
  value: '',
  onChange: (e) => { console.log('StorySelect changed', e.target.value) }
};
