import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Confirmation() {
  const [searchParams] = useSearchParams()
  const { clearCart } = useCart()
  const [cleared, setCleared] = useState(false)
  const sessionId = searchParams.get('session_id')

  useEffect(() => {
    if (!cleared) {
      clearCart()
      setCleared(true)
    }
  }, [clearCart, cleared])

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-8">
      <div className="text-6xl">✅</div>
      <h1 className="text-4xl font-bold">Order Confirmed!</h1>
      <p className="text-gray-400 text-lg max-w-lg mx-auto leading-relaxed">
        Your custom skateboard is being built. We'll ship it to you within
        5–7 business days.
      </p>

      {sessionId && (
        <div className="p-4 rounded-lg bg-surface-gray/30 border border-surface-gray inline-block">
          <p className="text-xs text-gray-500 font-mono">
            Order: {sessionId.substring(0, 12)}...
          </p>
        </div>
      )}

      <div className="pt-4">
        <Link
          to="/"
          className="inline-flex items-center justify-center px-8 py-4 rounded-lg gradient-accent text-base-dark font-bold transition-transform hover:scale-105"
        >
          Back to Home
        </Link>
      </div>
    </div>
  )
}