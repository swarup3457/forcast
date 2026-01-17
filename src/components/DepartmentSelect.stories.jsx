import React from 'react'
import Component from './DepartmentSelect'

export default {
  title: 'Components/DepartmentSelect',
  component: Component,
}

const Template = (args) => <div style={width: 320}><Component {...args} /></div>

export const Default = Template.bind({});
Default.args = {
  value: '',
  onChange: (e) => { console.log('DepartmentSelect changed', e.target.value) }
};
