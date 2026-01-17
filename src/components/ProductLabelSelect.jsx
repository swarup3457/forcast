import React from 'react'
import BaseSelect from './BaseSelect'

const options = [{"value": "pl1", "label": "Label 1"}, {"value": "pl2", "label": "Label 2"}]

export default function ProductLabelSelect({ value, onChange }) {
  return <BaseSelect label="Product Label" value={value} onChange={onChange} options={options} />
}
