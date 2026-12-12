const PRIORITY_LABEL = {
  high: 'Top wish',
  medium: 'Would love',
  low: 'Nice to have',
}

// Relative paths point into public/; prefix them with the site's base path
// so they also work under /christmas-wishlist/ on GitHub Pages.
function resolveImage(src) {
  if (!src) return null
  if (/^(https?:)?\/\//.test(src) || src.startsWith('data:')) return src
  return import.meta.env.BASE_URL + src.replace(/^\//, '')
}

export default function GalleryItem({ item, flipped }) {
  const { name, description, category, priority, price, link, image, icon } = item
  const src = resolveImage(image)

  return (
    <li className={`row priority-${priority}${flipped ? ' row--flip' : ''}`}>
      <div className="frame">
        <div className="frame__mat">
          {src ? (
            <img className="frame__img" src={src} alt={name} loading="lazy" />
          ) : (
            <div className="frame__img frame__img--placeholder" aria-hidden="true">
              {icon ?? '🎁'}
            </div>
          )}
        </div>
      </div>

      <div className="row__text">
        <span className="row__tag">{PRIORITY_LABEL[priority]}</span>
        <span className="row__category">{category}</span>
        <h2 className="row__name">{name}</h2>
        {description && <p className="row__desc">{description}</p>}
        <div className="row__meta">
          {price && <span className="row__price">{price}</span>}
          {link && (
            <a className="row__link" href={link} target="_blank" rel="noreferrer">
              View item →
            </a>
          )}
        </div>
      </div>
    </li>
  )
}
