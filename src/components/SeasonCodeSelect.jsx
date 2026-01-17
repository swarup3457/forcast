import React from 'react'
import BaseSelect from './BaseSelect'

const options = [{"value": "S1", "label": "S1"}, {"value": "S2", "label": "S2"}]

export default function SeasonCodeSelect({ value, onChange }) {
  return <BaseSelect label="Season Code" value={value} onChange={onChange} options={options} />
}
