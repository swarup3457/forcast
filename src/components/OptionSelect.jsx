import React from 'react'
import BaseSelect from './BaseSelect'

const options = [{"value": "option1", "label": "Option 1"}, {"value": "option2", "label": "Option 2"}, {"value": "option3", "label": "Option 3"}]

export default function OptionSelect({ value, onChange }) {
  return <BaseSelect label="Option" value={value} onChange={onChange} options={options} />
}
