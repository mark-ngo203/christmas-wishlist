import { useMemo, useState } from 'react'
import GalleryItem from './components/GalleryItem.jsx'
import Snowfall from './components/Snowfall.jsx'
import TownScene from './components/TownScene.jsx'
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
      <TownScene />
      <Snowfall density={0.00016} />

      <div className="page">
        <header className="hero">
          <p className="hero__eyebrow">A Letter to the North Pole</p>
          <h1 className="hero__title">Mark&apos;s Christmas Wishlist</h1>
          <div className="divider" aria-hidden="true">❄</div>
          <p className="plaque">
            {days === 0
              ? 'Merry Christmas!'
              : `${days} ${days === 1 ? 'Day' : 'Days'} Until Christmas`}
          </p>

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
        </header>

        <main>
          <ul className="gallery">
            {items.map((item, index) => (
              <GalleryItem key={item.id} item={item} flipped={index % 2 === 1} />
            ))}
          </ul>
        </main>

        <footer className="footer">Sealed with care &amp; sent by snowfall</footer>
      </div>
    </>
  )
}
