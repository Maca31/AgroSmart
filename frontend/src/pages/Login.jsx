import { useState } from 'react'
import { api } from '../services/api'

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    const { token } = await api.login(email, password)
    localStorage.setItem('token', token)
    onLogin(token)
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-sm mx-auto mt-20 p-6 bg-white rounded-lg shadow">
      <h1 className="text-2xl font-bold mb-2 text-green-700">🌱 AgroSmart</h1>
      <p className="text-gray-500 mb-6 text-sm">Plataforma de agricultura inteligente</p>
      <input type="email" placeholder="Email" value={email}
        onChange={e => setEmail(e.target.value)}
        className="w-full border border-gray-200 p-2 mb-3 rounded-lg text-sm" required />
      <input type="password" placeholder="Contraseña" value={password}
        onChange={e => setPassword(e.target.value)}
        className="w-full border border-gray-200 p-2 mb-4 rounded-lg text-sm" required />
      <button type="submit"
        className="w-full bg-green-600 text-white p-2 rounded-lg font-medium hover:bg-green-700">
        Entrar
      </button>
    </form>
  )
}
