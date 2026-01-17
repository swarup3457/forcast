import React from 'react'
import { FormControl, Select as MuiSelect, MenuItem } from '@mui/material'

export default function YesNoSelect({ value, onChange }) {
  return (
    <FormControl variant="outlined" size="small" fullWidth>
      <MuiSelect value={value} onChange={onChange}>
        <MenuItem value=""><em>None</em></MenuItem>
        <MenuItem value={true}>Yes</MenuItem>
        <MenuItem value={false}>No</MenuItem>
      </MuiSelect>
    </FormControl>
  )
}
