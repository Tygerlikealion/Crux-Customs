const express = require('express')
const { execSync } = require('child_process')
const router = express.Router()

// Get all components
router.get('/', (req, res) => {
  try {
    const result = execSync('team-db "SELECT * FROM products"', { encoding: 'utf8' })
    // The output is directly a JSON array from team-db
    // Find the first [ that starts a JSON array
    const start = result.indexOf('[')
    if (start === -1) {
      return res.json([])
    }
    const jsonStr = result.substring(start)
    const data = JSON.parse(jsonStr)
    res.json(data)
  } catch (err) {
    console.error('Error fetching components:', err.message.substring(0, 100))
    res.json([])
  }
})

// Get components by category
router.get('/:category', (req, res) => {
  try {
    const { category } = req.params
    const result = execSync(`team-db "SELECT * FROM products WHERE category='${category}'"`, { encoding: 'utf8' })
    const start = result.indexOf('[')
    if (start === -1) {
      return res.json([])
    }
    const data = JSON.parse(result.substring(start))
    res.json(data)
  } catch (err) {
    console.error('Error fetching by category:', err.message.substring(0, 100))
    res.json([])
  }
})

module.exports = router