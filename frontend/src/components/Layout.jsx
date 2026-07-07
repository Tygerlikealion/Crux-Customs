import { Outlet, Link, useLocation } from 'react-router-dom'
import { useState } from 'react'

export default function Layout() {
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/builder', label: 'Board Builder' },
    { path: '/catalog', label: 'Components' },
    { path: '/cart', label: 'Cart' },
  ]

  return (
    <div className="min-h-screen bg-base-dark text-white flex flex-col">
      {/* Navigation */}
      <header className="border-b border-surface-gray sticky top-0 bg-base-dark/95 backdrop-blur-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 transition-transform group-hover:scale-110">
                <img src="/assets/logo.png" alt="Crux Customs" className="w-full h-full object-contain" />
              </div>
              <span className="text-lg font-bold tracking-tight">
                <span className="text-white">CRUX</span>
                <span className="text-accent-cyan"> CUSTOMS</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map(link => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium transition-colors hover:text-accent-cyan ${
                    location.pathname === link.path
                      ? 'text-accent-cyan'
                      : 'text-gray-400'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Mobile menu button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden text-white p-2"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {menuOpen && (
          <div className="md:hidden border-t border-surface-gray">
            <div className="px-4 py-3 space-y-2">
              {navLinks.map(link => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMenuOpen(false)}
                  className={`block px-3 py-2 rounded text-sm font-medium transition-colors ${
                    location.pathname === link.path
                      ? 'text-accent-cyan bg-surface-gray'
                      : 'text-gray-400 hover:text-accent-cyan'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-surface-gray py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 opacity-70 grayscale hover:grayscale-0 transition-all">
              <img src="/assets/logo.png" alt="Crux Customs" className="w-full h-full object-contain" />
            </div>
            <span className="text-sm font-bold text-gray-400">
              CRUX CUSTOMS
            </span>
          </div>
          <p className="text-xs text-gray-500">
            Built for riders who refuse to ride stock.
          </p>
        </div>
      </footer>
    </div>
  )
}