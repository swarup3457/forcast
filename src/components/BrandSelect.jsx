import React from 'react'
import BaseSelect from './BaseSelect'

const options = [{"value": "primark", "label": "Primark"}, {"value": "zara", "label": "Zara"}, {"value": "hm", "label": "H&M"}]

export default function BrandSelect({ value, onChange }) {
  return <BaseSelect label="Brand*" value={value} onChange={onChange} options={options} />
}
