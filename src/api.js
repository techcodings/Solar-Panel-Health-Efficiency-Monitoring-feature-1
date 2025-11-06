import axios from 'axios'
export const API_BASE = import.meta.env.VITE_API_BASE || 'http://127.0.0.1:8000'

export const api = axios.create({
  baseURL: API_BASE,
  timeout: 20000
})

export const health = () => api.get('/health')

export const uploadSensors = (file) => {
  const form = new FormData()
  form.append('file', file)
  return api.post('/ingest/sensors', form, { headers: { 'Content-Type': 'multipart/form-data' } })
}

export const predictDaily = (date) => api.get('/predict/daily_output', { params: { date } })

export const detectAnomalies = (rows) => api.post('/detect/anomalies', { rows })

export const imageryIndices = (nir, red, swir2) => api.post('/imagery/indices', { nir, red, swir2 })

export const efficiencyHeatmap = (power_w, ghi, area_m2) => api.post('/heatmap/efficiency', { power_w, ghi, area_m2 })
