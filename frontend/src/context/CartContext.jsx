import { createContext, useContext, useState, useEffect, useCallback } from 'react'

const CartContext = createContext()

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem('crux-cart')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('crux-cart', JSON.stringify(items))
  }, [items])

  const addToCart = useCallback((build) => {
    setItems(prev => {
      // Generate a unique key for this exact configuration
      const key = Object.entries(build)
        .filter(([k]) => k !== 'quantity')
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([, v]) => v?.id || 'none')
        .join('::')

      const existing = prev.findIndex(item => item._key === key)
      if (existing >= 0) {
        const updated = [...prev]
        updated[existing] = { ...updated[existing], quantity: updated[existing].quantity + 1 }
        return updated
      }
      return [...prev, { ...build, _key: key, quantity: 1 }]
    })
  }, [])

  const removeFromCart = useCallback((key) => {
    setItems(prev => prev.filter(item => item._key !== key))
  }, [])

  const updateQuantity = useCallback((key, delta) => {
    setItems(prev => prev.map(item => {
      if (item._key !== key) return item
      const newQty = Math.max(1, item.quantity + delta)
      return { ...item, quantity: newQty }
    }))
  }, [])

  const clearCart = useCallback(() => {
    setItems([])
  }, [])

  const totalPrice = items.reduce((sum, item) => {
    const itemTotal = Object.entries(item)
      .filter(([k]) => ['deck','trucks','wheels','bearings','gripTape','graphic'].includes(k))
      .reduce((s, [, v]) => s + (v?.price || 0), 0)
    return sum + itemTotal * item.quantity
  }, 0)

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <CartContext.Provider value={{
      items, addToCart, removeFromCart, updateQuantity,
      clearCart, totalPrice, itemCount
    }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}