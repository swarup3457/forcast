import React from 'react'
import BaseSelect from './BaseSelect'

const options = [{"value": "uk", "label": "United Kingdom"}, {"value": "us", "label": "United States"}]

export default function CountrySelect({ value, onChange }) {
  return <BaseSelect label="Country" value={value} onChange={onChange} options={options} />
}
