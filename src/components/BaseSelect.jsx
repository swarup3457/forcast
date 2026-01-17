import React from 'react'
import { FormControl, InputLabel, Select as MuiSelect, MenuItem } from '@mui/material'

export default function BaseSelect({ label, value, onChange, options = [], size = 'small' }) {
  return (
    <FormControl variant="outlined" fullWidth size={size}>
      <InputLabel>{label}</InputLabel>
      <MuiSelect label={label} value={value} onChange={onChange}>
        <MenuItem value=""><em>None</em></MenuItem>
        {options.map((opt) => (
          <MenuItem key={opt.value} value={opt.value}>
            {opt.label}
          </MenuItem>
        ))}
      </MuiSelect>
    </FormControl>
  )
}
