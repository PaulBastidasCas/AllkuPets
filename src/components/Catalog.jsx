import { useMemo, useState } from 'react'
import { Search, Ruler, SlidersHorizontal } from 'lucide-react'
import { PRODUCTS, TONES } from '../data/catalog'
import ProductCard from './ProductCard'

const TYPES = ['Todos', 'Poncho', 'Hoodie']

export default function Catalog({ openProduct, openSizes }) {
  const [q, setQ] = useState('')
  const [type, setType] = useState('Todos')
  const [tone, setTone] = useState(null)
  const [sort, setSort] = useState('destacados')

  const list = useMemo(() => {
    let l = PRODUCTS.filter(p =>
      (type === 'Todos' || p.type === type) &&
      (!tone || p.tones.includes(tone)) &&
      (!q || (p.name + ' ' + p.blurb).toLowerCase().includes(q.toLowerCase()))
    )
    if (sort === 'menor') l = [...l].sort((a, b) => a.price - b.price)
    if (sort === 'mayor') l = [...l].sort((a, b) => b.price - a.price)
    return l
  }, [q, type, tone, sort])

  return (
    <section className="container page">
      <div className="page-head">
        <span className="eyebrow">Catálogo</span>
        <h1>Ponchos y hoodies andinos</h1>
        <p className="muted">Todos los modelos vienen en 6 tallas y en varias combinaciones de tejido.</p>
      </div>

      <div className="toolbar">
        <label className="search">
          <Search size={18} />
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Buscar por nombre o color…" />
        </label>
        <button className="btn btn-ghost btn-sm" onClick={openSizes}><Ruler size={16} /> ¿Cuál es mi talla?</button>
      </div>

      <div className="filters">
        <div className="chips">
          {TYPES.map(t => (
            <button key={t} className={`chip ${type === t ? 'on' : ''}`} onClick={() => setType(t)}>
              {t === 'Todos' ? 'Todos' : t + 's'}
            </button>
          ))}
        </div>
        <div className="chips">
          {TONES.map(t => (
            <button key={t.id} className={`chip ${tone === t.id ? 'on' : ''}`} onClick={() => setTone(tone === t.id ? null : t.id)}>
              <span className="dot" style={{ background: t.dot }} /> {t.label}
            </button>
          ))}
        </div>
        <label className="sort">
          <SlidersHorizontal size={16} />
          <select value={sort} onChange={e => setSort(e.target.value)}>
            <option value="destacados">Destacados</option>
            <option value="menor">Precio: menor a mayor</option>
            <option value="mayor">Precio: mayor a menor</option>
          </select>
        </label>
      </div>

      <p className="result-count">{list.length} {list.length === 1 ? 'modelo' : 'modelos'}</p>
      {list.length ? (
        <div className="grid">
          {list.map(p => <ProductCard key={p.id} product={p} onOpen={() => openProduct(p)} />)}
        </div>
      ) : (
        <div className="empty">
          <p>No encontramos modelos con esos filtros.</p>
          <button className="btn btn-ghost" onClick={() => { setQ(''); setTone(null); setType('Todos') }}>Limpiar filtros</button>
        </div>
      )}
    </section>
  )
}
