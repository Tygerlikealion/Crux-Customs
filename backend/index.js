const express = require('express')
const cors = require('cors')
const componentsRouter = require('./src/routes/components')
const checkoutRouter = require('./src/routes/checkout')

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

// API Routes
app.use('/api/components', componentsRouter)
app.use('/api', checkoutRouter)

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Crux Customs API running on port ${PORT}`)
})