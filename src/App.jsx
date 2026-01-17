import React, { useState } from 'react'
import { Box, Grid, Typography, Button, Chip } from '@mui/material'
import BrandSelect from './components/BrandSelect'
import DepartmentSelect from './components/DepartmentSelect'
import ClassSelect from './components/ClassSelect'
import SubClassSelect from './components/SubClassSelect'
import OptionSelect from './components/OptionSelect'
import CountrySelect from './components/CountrySelect'
import ProductLabelSelect from './components/ProductLabelSelect'
import StorySelect from './components/StorySelect'
import SeasonalitySelect from './components/SeasonalitySelect'
import SeasonCodeSelect from './components/SeasonCodeSelect'
import TableResults from './components/TableResults'

export default function App() {
  const [brandValue, setBrandValue] = useState('primark')
  const [departmentValue, setDepartmentValue] = useState('')
  const [classValue, setClassValue] = useState('')
  const [subClassValue, setSubClassValue] = useState('')
  const [optionValue, setOptionValue] = useState('')
  const [countryValue, setCountryValue] = useState('')
  const [productLabel, setProductLabel] = useState('')
  const [story, setStory] = useState('')
  const [seasonality, setSeasonality] = useState('')
  const [seasonCode, setSeasonCode] = useState('')

  const [showTable, setShowTable] = useState(false)
  const [tableRows, setTableRows] = useState([])

  const clearBrand = () => setBrandValue('')

  const onApply = () => {
    const payload = {
      brandValue,
      departmentValue,
      classValue,
      subClassValue,
      optionValue,
      countryValue,
      productLabel,
      story,
      seasonality,
      seasonCode,
    }

    // For demo purposes we build a few sample rows derived from the payload.
    // In a real app you would fetch data from an API using the payload as filters.
    const demoRows = [
      {
        optionName:
          `${payload.brandValue || 'Unknown'}_${payload.optionValue || 'OPT1'} - SAMPLE A`,
        location: '32049',
        locationName: '32049 - HEN_DUBAI HIL...',
        forecastModel: 'Holt-Winters',
        alpha: 0.9,
        beta: 0,
        gamma: 0,
        autoTune: true,
        enableForecast: false,
        enableAutoPublish: true,
      },
      {
        optionName:
          `${payload.brandValue || 'Unknown'}_${payload.optionValue || 'OPT2'} - SAMPLE B`,
        location: '33199',
        locationName: '33199 - HEN_NORTH SQ...',
        forecastModel: 'Holt-Winters',
        alpha: 0.9,
        beta: 0,
        gamma: 0,
        autoTune: true,
        enableForecast: true,
        enableAutoPublish: true,
      },
      {
        optionName:
          `${payload.brandValue || 'Unknown'}_${payload.optionValue || 'OPT3'} - SAMPLE C`,
        location: '31694',
        locationName: '31694 - HEN_MOROCCO...',
        forecastModel: 'Holt-Winters',
        alpha: 1,
        beta: 1,
        gamma: 0,
        autoTune: true,
        enableForecast: false,
        enableAutoPublish: true,
      },
    ]

    setTableRows(demoRows)
    setShowTable(true)

    // keep logging for debugging/demo
    console.log('Apply Payload:', payload)
  }

  return (
    <Box sx={{ p: 4, bgcolor: '#f3f6f8', minHeight: '100vh' }}>
      <Typography variant="h6" sx={{ mb: 3 }}>
        Merchandise Allocation & Replenishment System
      </Typography>

      <Box sx={{ p: 3, bgcolor: 'white', borderRadius: 1, boxShadow: 1 }}>
        <Typography variant="subtitle1" sx={{ mb: 2 }}>
          Forecast Parameters
        </Typography>

        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={2}>
            {/* {brandValue ? (
              <Chip
                label={brandValue.charAt(0).toUpperCase() + brandValue.slice(1)}
                onDelete={clearBrand}
              />
            ) : (
            )} */}
            <BrandSelect value={brandValue} onChange={(e) => setBrandValue(e.target.value)} />
          </Grid>

          <Grid item xs={12} sm={6} md={2}>
            <DepartmentSelect value={departmentValue} onChange={(e) => setDepartmentValue(e.target.value)} />
          </Grid>

          <Grid item xs={12} sm={6} md={2}>
            <ClassSelect value={classValue} onChange={(e) => setClassValue(e.target.value)} />
          </Grid>

          <Grid item xs={12} sm={6} md={2}>
            <SubClassSelect value={subClassValue} onChange={(e) => setSubClassValue(e.target.value)} />
          </Grid>

          <Grid item xs={12} sm={6} md={2}>
            <OptionSelect value={optionValue} onChange={(e) => setOptionValue(e.target.value)} />
          </Grid>

          <Grid item xs={12} sm={6} md={2}>
            <CountrySelect value={countryValue} onChange={(e) => setCountryValue(e.target.value)} />
          </Grid>

          <Grid item xs={12} md={2}>
            <ProductLabelSelect value={productLabel} onChange={(e) => setProductLabel(e.target.value)} />
          </Grid>

          <Grid item xs={12} md={2}>
            <StorySelect value={story} onChange={(e) => setStory(e.target.value)} />
          </Grid>

          <Grid item xs={12} md={2}>
            <SeasonalitySelect value={seasonality} onChange={(e) => setSeasonality(e.target.value)} />
          </Grid>

          <Grid item xs={12} md={2}>
            <SeasonCodeSelect value={seasonCode} onChange={(e) => setSeasonCode(e.target.value)} />
          </Grid>

          <Grid item xs={12} md={1}>
            <Button variant="outlined" onClick={onApply} fullWidth sx={{ height: 36 }}>
              Apply
            </Button>
          </Grid>
        </Grid>
      </Box>

      {/* Render results table below the parameters once Apply is clicked */}
      {showTable && <TableResults rows={tableRows} title="Detach" />}
    </Box>
  )
}
