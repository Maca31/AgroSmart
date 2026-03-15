const express = require('express')
const router  = express.Router()
const { authMiddleware } = require('../middleware/auth')

router.get('/', authMiddleware, async (req, res) => {
  // TODO: SELECT * FROM parcelas WHERE usuario_id = req.user.id (Supabase)
  res.json([])
})

router.post('/', authMiddleware, async (req, res) => {
  const { nombre, lat, lng, cultivo, hectareas } = req.body
  // TODO: INSERT INTO parcelas (Supabase)
  res.status(201).json({ message: 'Parcela creada', nombre })
})

module.exports = router
