const PRIORITY_LABEL = {
  high: 'Top wish',
  medium: 'Would love',
  low: 'Nice to have',
}

export default function WishCard({ item }) {
  const { name, description, category, priority, price, link } = item

  return (
    <li className={`wish-card priority-${priority}`}>
      <div className="wish-card__top">
        <span className="wish-card__category">{category}</span>
        <span className="wish-card__priority">{PRIORITY_LABEL[priority]}</span>
      </div>
      <h3 className="wish-card__name">{name}</h3>
      {description && <p className="wish-card__desc">{description}</p>}
      <div className="wish-card__bottom">
        {price && <span className="wish-card__price">{price}</span>}
        {link && (
          <a className="wish-card__link" href={link} target="_blank" rel="noreferrer">
            View item →
          </a>
        )}
      </div>
    </li>
  )
}
