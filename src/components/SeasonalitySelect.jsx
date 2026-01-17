import React from 'react'
import BaseSelect from './BaseSelect'

const options = [{"value": "high", "label": "High"}, {"value": "low", "label": "Low"}]

export default function SeasonalitySelect({ value, onChange }) {
  return <BaseSelect label="Seasonality" value={value} onChange={onChange} options={options} />
}
