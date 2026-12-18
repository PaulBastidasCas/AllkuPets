import { useState } from 'react'
import { Minus, Plus, Ruler, PawPrint, Hand, Truck, RefreshCw } from 'lucide-react'
import { PALETTES, SIZES, priceFor } from '../data/catalog'
import { useStore, money } from '../context/StoreContext'
import { Swatch } from './Tejido'
import SizeGuide from './SizeGuide'

export default function ProductModal({ product, onClose }) {
  const { addToCart, pointsFor, pet } = useStore()
  const [variant, setVariant] = useState(product.variants[0])
  const [size, setSize] = useState(pet?.size || 'S')
  const [qty, setQty] = useState(1)
  const [showGuide, setShowGuide] = useState(false)
  const unit = priceFor(product, size)

  return (
    <div className="pm">
      <div className="pm-media">
        <img src={product.img} alt={product.name} />
        <div className="pm-swatch-big">
          <Swatch colors={PALETTES[variant].colors} size={30} />
          <span>Tejido {PALETTES[variant].name}</span>
        </div>
      </div>
      <div className="pm-info">
        <span className="eyebrow">{product.type} andino</span>
        <h2>{product.name}</h2>
        <div className="pm-price">
          <strong>{money(unit * qty)}</strong>
          <span className="earn"><PawPrint size={14} /> Ganas {pointsFor(unit * qty)} huellitas</span>
        </div>
        <p className="muted">{product.blurb}</p>

        <div className="opt">
          <div className="opt-head"><span>Tejido</span><small>{PALETTES[variant].name}</small></div>
          <div className="variant-row">
            {product.variants.map(v => (
              <button key={v} className={`variant ${variant === v ? 'on' : ''}`} onClick={() => setVariant(v)} aria-label={PALETTES[v].name}>
                <Swatch colors={PALETTES[v].colors} size={34} />
              </button>
            ))}
          </div>
        </div>

        <div className="opt">
          <div className="opt-head">
            <span>Talla</span>
            <button className="btn-link sm" onClick={() => setShowGuide(s => !s)}><Ruler size={14} /> {showGuide ? 'Ocultar guía' : 'Guía de tallas'}</button>
          </div>
          <div className="size-row">
            {SIZES.map(s => (
              <button key={s.id} className={`size ${size === s.id ? 'on' : ''}`} onClick={() => setSize(s.id)}>
                {s.id}
                {s.extra > 0 && <small>+${s.extra}</small>}
              </button>
            ))}
          </div>
          {showGuide && <div className="inline-guide"><SizeGuide onPick={id => { setSize(id); setShowGuide(false) }} /></div>}
        </div>

        <div className="pm-buy">
          <div className="qty">
            <button onClick={() => setQty(q => Math.max(1, q - 1))} aria-label="Menos"><Minus size={16} /></button>
            <span>{qty}</span>
            <button onClick={() => setQty(q => q + 1)} aria-label="Más"><Plus size={16} /></button>
          </div>
          <button className="btn btn-primary grow" onClick={() => { addToCart(product.id, size, variant, qty); onClose() }}>
            Agregar · {money(unit * qty)}
          </button>
        </div>

        <ul className="pm-feats">
          <li><Hand size={16} /> Tejido artesanal de Otavalo</li>
          <li><Truck size={16} /> Envío a todo Ecuador y al exterior</li>
          <li><RefreshCw size={16} /> Cambio de talla en 15 días</li>
        </ul>
      </div>
    </div>
  )
}
