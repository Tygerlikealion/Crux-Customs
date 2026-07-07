import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const API = import.meta.env.VITE_API_URL || ''

const partLabels = {
  deck: 'Deck',
  graphic: 'Graphic',
  gripTape: 'Grip Tape',
  trucks: 'Trucks',
  wheels: 'Wheels',
  bearings: 'Bearings',
}

export default function Cart() {
  const { items, removeFromCart, updateQuantity, totalPrice, itemCount, clearCart } = useCart()
  const [checkingOut, setCheckingOut] = useState(false)
  const [error, setError] = useState('')

  const handleCheckout = async () => {
    setCheckingOut(true)
    setError('')
    try {
      const res = await fetch(`${API}/api/create-checkout-session`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items }),
      })
      const data = await res.json()
      if (data.url) {
        window.location.href = data.url
      } else {
        setError(data.error || 'Failed to create checkout session')
        setCheckingOut(false)
      }
    } catch (err) {
      setError('Network error. Please try again.')
      setCheckingOut(false)
    }
  }

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-6">
        <h1 className="text-3xl font-bold">Your Cart</h1>
        <div className="p-12 rounded-xl border border-surface-gray bg-surface-gray/30">
          <p className="text-gray-400 text-lg mb-4">Your cart is empty.</p>
          <p className="text-gray-500 text-sm mb-8">
            Build a custom board to get started.
          </p>
          <Link
            to="/builder"
            className="inline-flex items-center justify-center px-8 py-4 rounded-lg gradient-accent text-base-dark font-bold transition-transform hover:scale-105"
          >
            Start Building
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Your Cart</h1>
          <p className="text-gray-400 mt-1">{itemCount} item{itemCount !== 1 ? 's' : ''}</p>
        </div>
        <button
          onClick={clearCart}
          className="text-sm text-gray-500 hover:text-red-400 transition-colors"
        >
          Clear Cart
        </button>
      </div>

      <div className="space-y-6">
        {items.map(item => {
          const itemPrice = Object.entries(item)
            .filter(([k]) => Object.keys(partLabels).includes(k))
            .reduce((s, [, v]) => s + (v?.price || 0), 0)

          return (
            <div
              key={item._key}
              className="p-6 rounded-xl border border-surface-gray bg-surface-gray/30 space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-2 flex-1">
                  {Object.entries(partLabels).map(([key, label]) => (
                    <div key={key} className="flex items-center gap-2 text-sm">
                      <span className="text-gray-500 w-20 shrink-0">{label}</span>
                      <span className={item[key] ? 'text-white' : 'text-gray-600'}>
                        {item[key] ? item[key].name : '—'}
                        {item[key] && (
                          <span className="text-accent-cyan ml-2 font-mono">
                            ${item[key].price.toFixed(2)}
                          </span>
                        )}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  {/* Quantity controls */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item._key, -1)}
                      disabled={item.quantity <= 1}
                      className="w-8 h-8 rounded-lg border border-surface-gray flex items-center justify-center text-sm hover:bg-surface-gray transition-colors disabled:opacity-30"
                    >
                      −
                    </button>
                    <span className="w-8 text-center font-mono">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item._key, 1)}
                      className="w-8 h-8 rounded-lg border border-surface-gray flex items-center justify-center text-sm hover:bg-surface-gray transition-colors"
                    >
                      +
                    </button>
                  </div>

                  <div className="text-right">
                    <div className="text-accent-cyan font-bold font-mono">
                      ${(itemPrice * item.quantity).toFixed(2)}
                    </div>
                    {item.quantity > 1 && (
                      <div className="text-xs text-gray-500">
                        ${itemPrice.toFixed(2)} each
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => removeFromCart(item._key)}
                    className="text-gray-500 hover:text-red-400 transition-colors p-1"
                    title="Remove"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Summary & Checkout */}
      <div className="mt-8 p-6 rounded-xl border border-surface-gray bg-surface-gray/30">
        <div className="flex items-center justify-between mb-6">
          <span className="text-lg font-bold">Order Total</span>
          <span className="text-2xl font-bold text-accent-cyan font-mono">
            ${totalPrice.toFixed(2)}
          </span>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
            {error}
          </div>
        )}

        <button
          onClick={handleCheckout}
          disabled={checkingOut}
          className="w-full py-4 rounded-lg gradient-accent text-base-dark font-bold text-lg transition-all hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
        >
          {checkingOut ? 'Processing...' : 'Proceed to Checkout'}
        </button>
        <p className="text-xs text-gray-500 text-center mt-3">
          Secure checkout via Stripe. Your board will ship within 5-7 business days.
        </p>
      </div>

      <div className="text-center mt-6">
        <Link
          to="/builder"
          className="text-accent-cyan hover:underline text-sm"
        >
          ← Continue Building
        </Link>
      </div>
    </div>
  )
}