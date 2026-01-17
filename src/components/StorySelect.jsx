import React from 'react'
import BaseSelect from './BaseSelect'

const options = [{"value": "story1", "label": "Story 1"}, {"value": "story2", "label": "Story 2"}]

export default function StorySelect({ value, onChange }) {
  return <BaseSelect label="Story" value={value} onChange={onChange} options={options} />
}
