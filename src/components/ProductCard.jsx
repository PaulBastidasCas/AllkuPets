import { PALETTES } from '../data/catalog'
import { Swatch } from './Tejido'

export default function ProductCard({ product, onOpen }) {
  return (
    <button className="card" onClick={onOpen}>
      <div className="card-img">
        <img src={product.img} alt={product.name} loading="lazy" />
        {product.badge && <span className="tag">{product.badge}</span>}
        <span className="card-type">{product.type}</span>
      </div>
      <div className="card-body">
        <div className="card-title">
          <h3>{product.name}</h3>
          <span className="price">desde ${product.price}</span>
        </div>
        <div className="swatches">
          {product.variants.map(v => (
            <Swatch key={v} colors={PALETTES[v].colors} size={34} className="swatch-dot" />
          ))}
          <small>{product.variants.length} tejidos · XS–XXL</small>
        </div>
      </div>
    </button>
  )
}
