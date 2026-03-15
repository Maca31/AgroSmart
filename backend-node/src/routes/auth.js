const express = require('express')
const router  = express.Router()
const jwt     = require('jsonwebtoken')

router.post('/login', async (req, res) => {
  const { email, password } = req.body
  // TODO: verificar credenciales con Supabase Auth
  const token = jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: '7d' })
  res.json({ token })
})

router.post('/register', async (req, res) => {
  // TODO: crear usuario en Supabase
  res.status(201).json({ message: 'Usuario registrado correctamente' })
})

module.exports = router
