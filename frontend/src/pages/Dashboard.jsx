import { useEffect, useState } from 'react'
import { api } from '../services/api'
import CardMeteo from '../components/meteorologia/CardMeteo'
import CardRiesgo from '../components/ia/CardRiesgo'
import CardSuelo from '../components/suelo/CardSuelo'

export default function Dashboard({ parcelaId }) {
  const [meteo, setMeteo] = useState(null)
  const [prediccion, setPrediccion] = useState(null)
  const token = localStorage.getItem('token')

  useEffect(() => {
    if (!parcelaId) return
    api.getMeteo(parcelaId, token).then(setMeteo)
    api.getPrediccion(parcelaId, token).then(setPrediccion)
  }, [parcelaId])

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6">
      <CardMeteo datos={meteo} />
      <CardRiesgo prediccion={prediccion} />
      <CardSuelo parcelaId={parcelaId} />
    </div>
  )
}
