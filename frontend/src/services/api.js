// Todas las llamadas pasan por aquí — Flask es invisible para el frontend
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

const get = (url, token) => fetch(`${BASE_URL}${url}`, {
  headers: token ? { Authorization: `Bearer ${token}` } : {}
}).then(r => r.json())

export const api = {
  login:         (email, password) => fetch(`${BASE_URL}/auth/login`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  }).then(r => r.json()),
  getMeteo:      (id, token) => get(`/meteorologia/${id}`, token),
  getSuelo:      (id, token) => get(`/suelo/${id}`, token),
  getPrediccion: (id, token) => get(`/prediccion/${id}`, token),
  getParcelas:   (token)     => get('/parcelas', token),
}
