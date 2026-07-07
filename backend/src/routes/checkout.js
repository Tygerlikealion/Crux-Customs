const express = require('express')
const router = express.Router()
const stripe = require('../lib/stripe')

const DOMAIN = process.env.DOMAIN || 'http://localhost:5173'

// Create a Stripe Checkout Session
router.post('/create-checkout-session', async (req, res) => {
  try {
    const { items } = req.body

    if (!items || items.length === 0) {
      return res.status(400).json({ error: 'Cart is empty' })
    }

    if (!stripe) {
      return res.status(503).json({ error: 'Payment not configured (STRIPE_SECRET_KEY not set).' })
    }

    // Build Stripe line items from cart items
    const lineItems = items.flatMap(item => {
      // Get the component selections
      const components = ['deck', 'trucks', 'wheels', 'bearings', 'gripTape', 'graphic']
        .map(key => item[key])
        .filter(Boolean)

      // Each board is one line item with quantity
      const totalPrice = components.reduce((sum, c) => sum + c.price, 0)

      // Create a description string
      const desc = components
        .map(c => `${c.name} ($${c.price.toFixed(2)})`)
        .join(', ')

      return {
        price_data: {
          currency: 'usd',
          product_data: {
            name: `Custom Skateboard`,
            description: desc.substring(0, 240),
          },
          unit_amount: Math.round(totalPrice * 100), // Stripe uses cents
        },
        quantity: item.quantity,
      }
    })

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${DOMAIN}/confirmation?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${DOMAIN}/cart`,
      shipping_address_collection: {
        allowed_countries: ['US', 'CA'],
      },
    })

    res.json({ url: session.url })
  } catch (err) {
    console.error('Stripe checkout error:', err.message)
    res.status(500).json({ error: 'Failed to create checkout session' })
  }
})

module.exports = router