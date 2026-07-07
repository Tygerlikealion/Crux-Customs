// Stripe client - reads key from environment
// Returns the stripe client or null if not configured
let stripe = null

if (process.env.STRIPE_SECRET_KEY) {
  stripe = require('stripe')(process.env.STRIPE_SECRET_KEY, {
    apiVersion: '2023-10-16',
  })
} else {
  console.log('⚠️ STRIPE_SECRET_KEY not set. Checkout will return 503.')
}

module.exports = stripe