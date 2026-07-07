import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const API = import.meta.env.VITE_API_URL || ''

const defaultComponents = {
  decks: [],
  trucks: [],
  wheels: [],
  bearings: [],
  gripTape: [],
  graphics: [],
}

export default function Builder() {
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const [components, setComponents] = useState(defaultComponents)
  const [selected, setSelected] = useState({
    deck: null,
    graphic: null,
    gripTape: null,
    trucks: null,
    wheels: null,
    bearings: null,
  })
  const [loading, setLoading] = useState(true)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    fetch(`${API}/api/components`)
      .then(res => res.json())
      .then(data => {
        const grouped = { ...defaultComponents }
        data.forEach(c => {
          const key = c.category
          if (grouped[key]) grouped[key].push(c)
        })
        setComponents(grouped)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const totalPrice = Object.values(selected).reduce((sum, item) => {
    return sum + (item ? item.price : 0)
  }, 0)

  const groupedCategories = [
    { key: 'decks', label: 'Deck Shape', selectedKey: 'deck' },
    { key: 'graphics', label: 'Graphic', selectedKey: 'graphic' },
    { key: 'gripTape', label: 'Grip Tape', selectedKey: 'gripTape' },
    { key: 'trucks', label: 'Trucks', selectedKey: 'trucks' },
    { key: 'wheels', label: 'Wheels', selectedKey: 'wheels' },
    { key: 'bearings', label: 'Bearings', selectedKey: 'bearings' },
  ]

  const handleAddToCart = () => {
    if (!selected.deck) return
    addToCart(selected)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-base-dark">
        <p className="text-gray-400">Loading components...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-base-dark">
      {/* Builder Hero Header */}
      <div className="relative h-48 overflow-hidden border-b border-surface-gray">
        <div className="absolute inset-0 bg-gradient-to-br from-accent-cyan/5 via-transparent to-accent-magenta/5" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Board <span className="text-accent-cyan">Builder</span></h1>
          <p className="text-gray-400 mt-2 max-w-lg">
            Customize every component of your skateboard.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Builder Options */}
          <div className="flex-1 space-y-12">
            {groupedCategories.map(({ key, label, selectedKey }) => (
              <section key={key}>
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  {label}
                  {selected[selectedKey] && (
                    <span className="text-accent-cyan text-sm font-normal">
                      — {selected[selectedKey].name}
                    </span>
                  )}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {components[key].length === 0 && (
                    <p className="text-gray-500 text-sm col-span-full">No options available yet.</p>
                  )}
                  {components[key].map(item => (
                    <button
                      key={item.id}
                      onClick={() => setSelected(prev => ({ ...prev, [selectedKey]: item }))}
                      className={`group text-left p-4 rounded-lg border transition-all ${
                        selected[selectedKey]?.id === item.id
                          ? 'border-accent-cyan bg-accent-cyan/10'
                          : 'border-surface-gray bg-surface-gray/30 hover:border-accent-cyan/30'
                      }`}
                    >
                      {item.image_url && (
                        <div className="aspect-video w-full mb-3 overflow-hidden rounded bg-base-dark/50 flex items-center justify-center p-2">
                          <img
                            src={item.image_url}
                            alt={item.name}
                            className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform"
                          />
                        </div>
                      )}
                      <div className="text-sm font-medium">{item.name}</div>
                      {item.description && (
                        <div className="text-xs text-gray-400 mt-1">{item.description}</div>
                      )}
                      <div className="text-accent-cyan text-sm font-mono mt-2">
                        ${item.price.toFixed(2)}
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:w-80 shrink-0">
            <div className="sticky top-24 space-y-6">
              {/* Visual Preview Card */}
              <div className="p-6 rounded-xl border border-surface-gray bg-surface-gray/30 text-center">
                <h3 className="text-lg font-bold mb-4">Preview</h3>
                <div className="relative aspect-[1/3] w-32 mx-auto bg-base-dark/50 rounded-full border border-surface-gray overflow-hidden p-2 flex items-center justify-center">
                  {selected.deck ? (
                    <div className="relative w-full h-full flex items-center justify-center">
                      <span className="text-[10px] text-gray-500 uppercase tracking-widest z-0">
                        {selected.deck.name}
                      </span>
                    </div>
                  ) : (
                    <div className="text-gray-600 text-xs px-2 italic">Select a shape to start</div>
                  )}
                </div>
              </div>

              <div className="p-6 rounded-xl border border-surface-gray bg-surface-gray/30 space-y-4">
                <h3 className="text-lg font-bold">Your Build</h3>
                <div className="space-y-3 text-sm">
                  {groupedCategories.map(({ label, selectedKey }) => (
                    <div key={selectedKey} className="flex justify-between">
                      <span className="text-gray-400">{label}</span>
                      <span className={selected[selectedKey] ? 'text-white' : 'text-gray-600'}>
                        {selected[selectedKey] ? selected[selectedKey].name : '—'}
                      </span>
                    </div>
                  ))}
                  <div className="border-t border-surface-gray pt-3 flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span className="text-accent-cyan">${totalPrice.toFixed(2)}</span>
                  </div>
                </div>
                <button
                  disabled={!selected.deck}
                  onClick={handleAddToCart}
                  className={`w-full py-3 rounded-lg font-bold transition-all ${
                    !selected.deck
                      ? 'bg-surface-gray text-gray-500 cursor-not-allowed'
                      : added
                        ? 'bg-green-500 text-white'
                        : 'gradient-accent text-base-dark hover:scale-105'
                  }`}
                >
                  {!selected.deck
                    ? 'Select a Deck First'
                    : added
                      ? '✓ Added to Cart!'
                      : 'Add to Cart'}
                </button>
                {added && (
                  <button
                    onClick={() => navigate('/cart')}
                    className="w-full py-3 rounded-lg border border-accent-cyan text-accent-cyan font-medium transition-all hover:bg-accent-cyan/10"
                  >
                    View Cart →
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}