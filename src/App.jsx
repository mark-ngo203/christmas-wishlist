import { useMemo, useState } from 'react'
import Snowfall from './components/Snowfall.jsx'
import WishCard from './components/WishCard.jsx'
import { wishlist } from './data/wishlist.js'
import './App.css'

const PRIORITY_ORDER = { high: 0, medium: 1, low: 2 }

function daysUntilChristmas() {
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  let xmas = new Date(now.getFullYear(), 11, 25)
  if (today > xmas) xmas = new Date(now.getFullYear() + 1, 11, 25)
  return Math.round((xmas - today) / 86_400_000)
}

export default function App() {
  const [category, setCategory] = useState('All')
  const days = daysUntilChristmas()

  const categories = useMemo(
    () => ['All', ...new Set(wishlist.map((item) => item.category))],
    [],
  )

  const items = useMemo(
    () =>
      wishlist
        .filter((item) => category === 'All' || item.category === category)
        .sort((a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]),
    [category],
  )

  return (
    <>
      <Snowfall />
      <div className="page">
        <header className="hero">
          <p className="hero__eyebrow">✦ Season&apos;s Greetings ✦</p>
          <h1 className="hero__title">My Christmas Wishlist</h1>
          <p className="hero__countdown">
            {days === 0 ? 'Merry Christmas! 🎄' : `${days} day${days === 1 ? '' : 's'} until Christmas`}
          </p>
        </header>

        <nav className="filters" aria-label="Filter by category">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              className={`filter${c === category ? ' is-active' : ''}`}
              aria-pressed={c === category}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </nav>

        <main>
          <ul className="wish-grid">
            {items.map((item) => (
              <WishCard key={item.id} item={item} />
            ))}
          </ul>
        </main>

        <footer className="footer">Made with ❤️ and a little bit of snow</footer>
      </div>
    </>
  )
}
