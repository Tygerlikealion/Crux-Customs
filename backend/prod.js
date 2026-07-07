const express = require('express')
const cors = require('cors')
const path = require('path')
const componentsRouter = require('./src/routes/components')
const checkoutRouter = require('./src/routes/checkout')

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())

// API Routes (must come before static files)
app.use('/api/components', componentsRouter)
app.use('/api', checkoutRouter)

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// Serve built frontend
const distPath = path.join(__dirname, '..', 'frontend', 'dist')
app.use(express.static(distPath))

// SPA fallback — serve index.html for all non-API, non-file routes
app.use((req, res, next) => {
  if (req.path.startsWith('/api')) {
    return res.status(404).json({ error: 'API route not found' })
  }
  // Only serve index.html for non-file paths (let 404s on missing assets fall through)
  res.sendFile(path.join(distPath, 'index.html'), (err) => {
    if (err) next(err)
  })
})

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Crux Customs production server running on port ${PORT}`)
  console.log(`   Frontend: http://localhost:${PORT}`)
  console.log(`   API: http://localhost:${PORT}/api/health`)
  if (!process.env.STRIPE_SECRET_KEY) {
    console.log(`   ⚠️  STRIPE_SECRET_KEY not set — checkout disabled`)
  }
})