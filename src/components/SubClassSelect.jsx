import React from 'react'
import BaseSelect from './BaseSelect'

const options = [{"value": "tshirts", "label": "T-Shirts"}, {"value": "shirts", "label": "Shirts"}]

export default function SubClassSelect({ value, onChange }) {
  return <BaseSelect label="Sub Class" value={value} onChange={onChange} options={options} />
}
