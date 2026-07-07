import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const API = import.meta.env.VITE_API_URL || ''

const categoryInfo = {
  decks: { label: 'Decks', icon: '🛹', color: 'text-accent-cyan' },
  trucks: { label: 'Trucks', icon: '🔩', color: 'text-accent-magenta' },
  wheels: { label: 'Wheels', icon: '⚙️', color: 'text-accent-cyan' },
  bearings: { label: 'Bearings', icon: '🔘', color: 'text-accent-magenta' },
  gripTape: { label: 'Grip Tape', icon: '⬛', color: 'text-accent-cyan' },
  graphics: { label: 'Graphics', icon: '🎨', color: 'text-accent-magenta' },
}

export default function Catalog() {
  const [components, setComponents] = useState([])
  const [activeCategory, setActiveCategory] = useState('all')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`${API}/api/components`)
      .then(res => res.json())
      .then(data => {
        setComponents(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const categories = ['all', ...Object.keys(categoryInfo)]
  const filtered = activeCategory === 'all'
    ? components
    : components.filter(c => c.category === activeCategory)

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <p className="text-gray-400">Loading components...</p>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Components</h1>
        <p className="text-gray-400 mt-2">
          Browse all available skateboard components and parts.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeCategory === cat
                ? 'gradient-accent text-base-dark'
                : 'bg-surface-gray text-gray-400 hover:text-white'
            }`}
          >
            {cat === 'all' ? 'All' : categoryInfo[cat]?.label || cat}
          </button>
        ))}
      </div>

      {/* Component Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-500">No components found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map(item => (
            <div
              key={item.id}
              className="group p-6 rounded-xl border border-surface-gray bg-surface-gray/30 hover:border-accent-cyan/30 transition-all space-y-4"
            >
              <div className="aspect-square w-full relative overflow-hidden rounded-lg bg-base-dark/50 flex items-center justify-center p-4">
                {item.image_url ? (
                  <img
                    src={item.image_url}
                    alt={item.name}
                    className="max-w-full max-h-full object-contain transition-transform group-hover:scale-110"
                  />
                ) : (
                  <span className="text-4xl">
                    {categoryInfo[item.category]?.icon || '📦'}
                  </span>
                )}
              </div>
              <div className="flex items-center justify-between">
                <span className={`text-xs font-medium ${categoryInfo[item.category]?.color || 'text-gray-400'}`}>
                  {categoryInfo[item.category]?.label || item.category}
                </span>
              </div>
              <h3 className="font-bold group-hover:text-accent-cyan transition-colors">{item.name}</h3>
              {item.description && (
                <p className="text-sm text-gray-400">{item.description}</p>
              )}
              <div className="flex items-center justify-between pt-2">
                <span className="text-accent-cyan font-mono font-bold">
                  ${item.price.toFixed(2)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="text-center mt-12">
        <Link
          to="/builder"
          className="inline-flex items-center justify-center px-8 py-4 rounded-lg gradient-accent text-base-dark font-bold transition-transform hover:scale-105"
        >
          Build a Board with These Parts
        </Link>
      </div>
    </div>
  )
}