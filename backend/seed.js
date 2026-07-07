#!/usr/bin/env node
const { execSync } = require('child_process')

function db(sql) {
  const escaped = sql.replace(/"/g, '\\"')
  try {
    const result = execSync(`team-db "${escaped}"`, { encoding: 'utf8' })
    const match = result.match(/\[[\s\S]*\]|\{[\s\S]*\}/)
    if (match) {
      try { return JSON.parse(match[0]) } catch { return match[0] }
    }
    return result
  } catch (err) {
    console.error(`DB Error: ${err.message.substring(0, 100)}`)
    return null
  }
}

console.log('Seeding Crux Customs product data with updated visual asset paths...')

db(`CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  category TEXT NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  price REAL NOT NULL,
  specs TEXT,
  image_url TEXT,
  created_at TEXT DEFAULT (datetime('now'))
)`)

console.log('✓ Products table ready')
db('DELETE FROM products')

const products = [
  // Decks
  ['deck-popsicle', 'decks', 'Popsicle Deck', 'Classic street/park deck', 49.99, '8.0x32, 7-ply maple', '/assets/shapes/popsicle.png'],
  ['deck-old-school', 'decks', 'Old School Deck', 'Wide retro shape', 54.99, '9.5x33, 7-ply maple', '/assets/shapes/old-school.png'],
  ['deck-cruiser', 'decks', 'Cruiser Deck', 'Compact cruiser shape', 44.99, '8.5x30, 7-ply maple', '/assets/shapes/cruiser.png'],
  ['deck-longboard', 'decks', 'Longboard Deck', 'Drop-through longboard deck', 59.99, '9x40, 9-ply maple', '/assets/shapes/longboard.png'],
  ['deck-mini', 'decks', 'Mini Deck', 'Mini cruiser deck', 39.99, '7.5x28, 6-ply maple', '/assets/shapes/mini.png'],
  // Trucks
  ['truck-standard-50', 'trucks', 'Matte Black 5.0', 'Standard street trucks, matte black', 34.99, '5.0 axle, aluminum', '/assets/components/trucks-matte-black.png'],
  ['truck-standard-525', 'trucks', 'Chrome 5.25', 'Standard trucks, polished chrome', 36.99, '5.25 axle, aluminum', '/assets/components/trucks-chrome.png'],
  ['truck-hollow', 'trucks', 'Premium Hollow Black', 'Lightweight hollow axle, matte black', 49.99, '5.25 axle, chromoly', '/assets/components/trucks-matte-black.png'],
  ['truck-ultralight', 'trucks', 'Ultra Light Chrome', 'Titanium axle, ultra lightweight, chrome', 59.99, '5.25 axle, titanium', '/assets/components/trucks-chrome.png'],
  // Wheels
  ['wheel-cyan-52mm', 'wheels', 'Cyan 52mm', 'Hard street wheels, 99A durometer', 24.99, '52mm, 99A', '/assets/components/wheels-cyan.png'],
  ['wheel-magenta-54mm', 'wheels', 'Magenta 54mm', 'All-round park wheels, 97A durometer', 26.99, '54mm, 97A', '/assets/components/wheels-magenta.png'],
  ['wheel-cyan-60mm', 'wheels', 'Cyan Cruiser 60mm', 'Soft cruiser wheels, 78A durometer', 29.99, '60mm, 78A', '/assets/components/wheels-cyan.png'],
  ['wheel-magenta-70mm', 'wheels', 'Magenta Longboard 70mm', 'Longboard wheels, 80A durometer', 34.99, '70mm, 80A', '/assets/components/wheels-magenta.png'],
  // Bearings
  ['bearing-abec5', 'bearings', 'Standard ABEC-5', 'Entry level bearings, durable steel', 12.99, 'ABEC-5, steel', '/assets/components/bearings.png'],
  ['bearing-abec7', 'bearings', 'Premium ABEC-7', 'Mid-range bearings, smooth ride', 24.99, 'ABEC-7, steel', '/assets/components/bearings.png'],
  ['bearing-ceramic', 'bearings', 'Ceramic Bearings', 'High-speed ceramic bearings', 44.99, 'ABEC-9, ceramic', '/assets/components/bearings.png'],
  ['bearing-swiss', 'bearings', 'Swiss Bearings', 'Top-tier Swiss precision bearings', 59.99, 'ABEC-9, Swiss steel', '/assets/components/bearings.png'],
  // Grip Tape
  ['grip-standard', 'gripTape', 'Logo Pattern Black', 'Custom laser-cut logo grip tape', 14.99, 'Black sheet', '/assets/components/grip-tape-pattern.png'],
  // Graphics
  ['graphic-cyber-street', 'graphics', 'Cyber Street', 'Neon graffiti / Circuit style', 14.99, 'Digital print', '/assets/decks/cyber-street.png'],
  ['graphic-abstract-flow', 'graphics', 'Abstract Flow', 'Cyan/Magenta liquid gradients', 14.99, 'Digital print', '/assets/decks/abstract-flow.png'],
  ['graphic-retro-wave', 'graphics', 'Retro Wave', '80s Synthwave aesthetic', 14.99, 'Digital print', '/assets/decks/retro-wave.png'],
  ['graphic-minimalist-geometry', 'graphics', 'Minimalist Geometry', 'Sharp black/cyan geometric patterns', 14.99, 'Digital print', '/assets/decks/minimalist-geometry.png'],
  ['graphic-skater-skeleton', 'graphics', 'Skater Skeleton', 'X-ray skeleton performing an ollie', 14.99, 'Digital print', '/assets/decks/skater-skeleton.png'],
  ['graphic-cosmic-nebula', 'graphics', 'Cosmic Nebula', 'Atmospheric space nebula', 14.99, 'Digital print', '/assets/decks/cosmic-nebula.png'],
  ['graphic-glitch-art', 'graphics', 'Glitch Art', 'Digital corruption / Chromatic aberration', 14.99, 'Digital print', '/assets/decks/glitch-art.png'],
  ['graphic-oni-mask', 'graphics', 'Oni Mask', 'Mechanical Japanese Oni mask', 14.99, 'Digital print', '/assets/decks/oni-mask.png'],
  ['graphic-topo-map', 'graphics', 'Topo Map', 'Neon contour line topographic map', 14.99, 'Digital print', '/assets/decks/topo-map.png'],
  ['graphic-pixel-city', 'graphics', 'Pixel City', '16-bit futuristic cityscape', 14.99, 'Digital print', '/assets/decks/pixel-city.png'],
]

let ok = 0
for (const [id, category, name, desc, price, specs, imageUrl] of products) {
  const sql = `INSERT INTO products(id,category,name,description,price,specs,image_url) VALUES('${id}','${category}','${name}','${desc}',${price},'${specs}','${imageUrl}')`
  if (db(sql)) ok++
}

console.log(`✓ ${ok} products seeded`)
const count = db('SELECT COUNT(*) as count FROM products')
console.log(`Total: ${JSON.stringify(count)}`)
console.log('Done!')
