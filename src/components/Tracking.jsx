import { useState } from 'react'
import { Check, Search, Package } from 'lucide-react'
import { useStore, money } from '../context/StoreContext'
import { ORDER_STEPS } from '../data/catalog'

export function Tracker({ status }) {
  return (
    <ol className="tracker">
      {ORDER_STEPS.map((s, i) => (
        <li key={s.title} className={i < status ? 'done' : i === status ? 'cur' : ''}>
          <span className="tk-dot">{i < status ? <Check size={13} /> : null}</span>
          <div><strong>{s.title}</strong><small>{s.desc}</small></div>
        </li>
      ))}
    </ol>
  )
}

export default function Tracking() {
  const { orders, customRequests } = useStore()
  const [code, setCode] = useState('')
  const [found, setFound] = useState(orders[0] || null)
  const [err, setErr] = useState('')

  const search = e => {
    e.preventDefault()
    const o = orders.find(x => x.id.toLowerCase() === code.trim().toLowerCase())
    if (o) { setFound(o); setErr('') } else setErr('No encontramos ese pedido. Prueba con AP-1027.')
  }

  return (
    <section className="container page narrow">
      <div className="page-head">
        <span className="eyebrow">Seguimiento</span>
        <h1>¿Dónde está mi poncho?</h1>
        <p className="muted">Ingresa tu número de pedido para ver en qué etapa está.</p>
      </div>
      <form className="track-form" onSubmit={search}>
        <label className="search"><Search size={18} /><input value={code} onChange={e => setCode(e.target.value)} placeholder="Ej. AP-1027" /></label>
        <button className="btn btn-primary">Buscar</button>
      </form>
      {err && <p className="error">{err}</p>}

      {found && (
        <div className="panel">
          <div className="order-head">
            <div><span className="eyebrow">Pedido</span><h3>{found.id}</h3></div>
            <div className="right"><small>{found.date}</small><strong>{money(found.total)}</strong></div>
          </div>
          <p className="muted sm">Destino: {found.city}</p>
          <ul className="order-items">
            {found.items.map((it, i) => <li key={i}>{it.qty} × {it.name} <small>· Talla {it.size} · {it.variant}</small></li>)}
          </ul>
          <Tracker status={found.status} />
        </div>
      )}

      <h3 className="sub-title">Mis pedidos</h3>
      <div className="order-list">
        {orders.map(o => (
          <button key={o.id} className={`order-row ${found?.id === o.id ? 'on' : ''}`} onClick={() => setFound(o)}>
            <Package size={18} />
            <span><strong>{o.id}</strong><small>{o.date} · {ORDER_STEPS[o.status].title}</small></span>
            <span className="price">{money(o.total)}</span>
          </button>
        ))}
        {customRequests.map(r => (
          <div key={r.id} className="order-row">
            <Package size={18} />
            <span><strong>{r.id}</strong><small>Pedido a medida · en revisión</small></span>
            <span className="price">~{money(r.estimate)}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
