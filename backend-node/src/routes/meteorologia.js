const express = require('express')
const router  = express.Router()
const { authMiddleware } = require('../middleware/auth')

router.get('/:parcelaId', authMiddleware, async (req, res) => {
  try {
    const flaskUrl  = process.env.FLASK_URL || 'http://localhost:5000'
    const response  = await fetch(`${flaskUrl}/api/meteorologia/${req.params.parcelaId}`)
    const datos     = await response.json()
    res.json(datos)
  } catch (error) {
    console.error('Flask error (meteorologia):', error.message)
    res.status(503).json({ error: 'Servicio temporalmente no disponible' })
  }
})

module.exports = router
