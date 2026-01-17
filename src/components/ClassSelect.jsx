import React from 'react'
import BaseSelect from './BaseSelect'

const options = [{"value": "tops", "label": "Tops"}, {"value": "bottoms", "label": "Bottoms"}, {"value": "accessories", "label": "Accessories"}]

export default function ClassSelect({ value, onChange }) {
  return <BaseSelect label="Class" value={value} onChange={onChange} options={options} />
}
