import { Link } from 'react-router-dom'

const features = [
  {
    title: 'Deck Shape',
    desc: 'Popsicle, Old School, Cruiser, Longboard, or Mini — ride your shape.',
    image: '/assets/shapes/popsicle.png',
  },
  {
    title: 'Custom Graphics',
    desc: 'Choose from preset designs or upload your own artwork.',
    image: '/assets/decks/cyber-street.png',
  },
  {
    title: 'Premium Parts',
    desc: 'Pick your trucks, wheels, bearings, and grip tape from top brands.',
    image: '/assets/components/trucks-chrome.png',
  },
]

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-[80vh] flex items-center">
        {/* Hero Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/assets/marketing/hero-main.png" 
            alt="Custom Skateboard" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-base-dark via-base-dark/60 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="text-center space-y-8">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight">
              Build Your
              <br />
              <span className="gradient-accent bg-clip-text text-transparent">
                Perfect Ride
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Every skater is different. Your board should be too. Choose every component,
              design every detail, and get a custom-built skateboard delivered to your door.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/builder"
                className="inline-flex items-center justify-center px-8 py-4 rounded-lg gradient-accent text-base-dark font-bold text-lg transition-transform hover:scale-105"
              >
                Start Building
              </Link>
              <Link
                to="/catalog"
                className="inline-flex items-center justify-center px-8 py-4 rounded-lg border border-surface-gray text-white font-medium text-lg hover:bg-surface-gray transition-colors"
              >
                Browse Components
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative gradients */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-cyan/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-magenta/10 rounded-full blur-3xl pointer-events-none" />
      </section>

      {/* Features */}
      <section className="border-t border-surface-gray py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            Every Detail <span className="text-accent-cyan">Yours</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <div
                key={i}
                className="group p-8 rounded-xl border border-surface-gray bg-surface-gray/30 hover:border-accent-cyan/30 transition-colors text-center space-y-4"
              >
                <div className="h-40 flex items-center justify-center">
                  <img
                    src={f.image}
                    alt={f.title}
                    className="max-h-full max-w-full object-contain transition-transform group-hover:scale-110"
                  />
                </div>
                <h3 className="text-xl font-bold">{f.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-surface-gray py-20">
        <div className="max-w-3xl mx-auto px-4 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">
            Ready to build your <span className="text-accent-magenta">crux</span>?
          </h2>
          <p className="text-gray-400 text-lg">
            From $89 for a complete custom board. Free shipping on orders over $150.
          </p>
          <Link
            to="/builder"
            className="inline-flex items-center justify-center px-8 py-4 rounded-lg gradient-accent text-base-dark font-bold text-lg transition-transform hover:scale-105"
          >
            Build Now
          </Link>
        </div>
      </section>
    </div>
  )
}