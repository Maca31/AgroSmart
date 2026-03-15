const express = require('express')
const cors    = require('cors')
require('dotenv').config()

const app = express()
app.use(cors())
app.use(express.json())

app.use('/api/auth',         require('./routes/auth'))
app.use('/api/parcelas',     require('./routes/parcelas'))
app.use('/api/meteorologia', require('./routes/meteorologia'))
app.use('/api/suelo',        require('./routes/suelo'))
app.use('/api/prediccion',   require('./routes/prediccion'))

app.get('/health', (_, res) => res.json({ status: 'ok', service: 'agrosmart-node' }))

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`✅ Node API en http://localhost:${PORT}`))
