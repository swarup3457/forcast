import React from 'react'
import BaseSelect from './BaseSelect'

const options = [{"value": "women", "label": "Women"}, {"value": "men", "label": "Men"}, {"value": "kids", "label": "Kids"}]

export default function DepartmentSelect({ value, onChange }) {
  return <BaseSelect label="Department*" value={value} onChange={onChange} options={options} />
}
