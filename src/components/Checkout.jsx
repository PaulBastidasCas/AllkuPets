import { useMemo, useState } from 'react'
import { CreditCard, Landmark, Smartphone, Check, ChevronLeft, Lock, PawPrint, Package, Upload, Gift } from 'lucide-react'
import { useStore, money } from '../context/StoreContext'
import { PROVINCES, ZONES, COUNTRIES, FREE_SHIPPING_FROM } from '../data/catalog'
import { Tracker } from './Tracking'

const STEPS = ['Envío', 'Pago', 'Listo']

export default function Checkout({ go }) {
  const store = useStore()
  const { cartLines, subtotal, coupon, discountFor, placeOrder, level } = store
  const [step, setStep] = useState(0)
  const [order, setOrder] = useState(null)
  const [paying, setPaying] = useState(false)
  const [c, setC] = useState({ name: '', phone: '', email: '', mode: 'nacional', province: 'Pichincha', country: 'Estados Unidos', city: '', address: '' })
  const [pay, setPay] = useState('card')
  const [card, setCard] = useState({ number: '4242 4242 4242 4242', name: '', exp: '12/28', cvv: '123' })
  const set = k => e => setC(s => ({ ...s, [k]: e.target.value }))

  const zoneKey = c.mode === 'local' ? 'local' : c.mode === 'intl' ? 'intl' : PROVINCES.find(p => p[0] === c.province)?.[1] || 'sierra'
  const zone = ZONES[zoneKey]
  const discount = discountFor(subtotal)
  const freeShip =
    zoneKey !== 'intl' && zoneKey !== 'local' &&
    (subtotal - discount >= FREE_SHIPPING_FROM || coupon?.kind === 'shipping' || level.current.id === 'guardian')
  const shipCost = zoneKey === 'local' || freeShip ? 0 : zone.cost
  const total = +(subtotal - discount + shipCost).toFixed(2)

  const okShipping = c.name && c.phone && (c.mode === 'local' || (c.city && c.address))

  const confirm = () => {
    setPaying(true)
    setTimeout(() => {
      const o = placeOrder({
        total,
        shipping: { cost: shipCost, zone: zone.label },
        customer: { ...c, city: c.mode === 'local' ? 'Retiro en Otavalo' : `${c.city}, ${c.mode === 'intl' ? c.country : c.province}` },
        payment: pay,
      })
      setOrder(o)
      setPaying(false)
      setStep(2)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }, 1400)
  }

  if (!cartLines.length && !order) {
    return (
      <section className="container page narrow">
        <div className="empty">
          <Package size={40} />
          <p>No tienes productos en el carrito.</p>
          <button className="btn btn-primary" onClick={() => go('catalogo')}>Ir al catálogo</button>
        </div>
      </section>
    )
  }

  const summary = (
    <aside className="summary">
      <h3>Resumen</h3>
      {(order ? order.items : cartLines).map((l, i) => (
        <div className="sum-line" key={i}>
          {!order && <img src={l.product.img} alt="" />}
          <span>{order ? l.name : l.product.name}<small>Talla {order ? l.size : l.sizeId} · {order ? l.variant : l.variant.name} · x{l.qty}</small></span>
          {!order && <strong>{money(l.line)}</strong>}
        </div>
      ))}
      {!order && (
        <>
          <div className="sum-row"><span>Subtotal</span><span>{money(subtotal)}</span></div>
          {discount > 0 && <div className="sum-row accent"><span>Descuento Club</span><span>−{money(discount)}</span></div>}
          {coupon?.kind === 'gift' && <div className="sum-row accent"><span><Gift size={14} /> Bandana andina</span><span>Gratis</span></div>}
          <div className="sum-row"><span>Envío · {zone.label}</span><span>{shipCost === 0 ? 'Gratis' : money(shipCost)}</span></div>
          <div className="sum-row total"><span>Total</span><span>{money(total)}</span></div>
          <div className="sum-earn"><PawPrint size={15} /><span>Ganarás <strong>{store.pointsFor(total - shipCost)}</strong> huellitas</span></div>
        </>
      )}
      {order && <div className="sum-row total"><span>Total pagado</span><span>{money(order.total)}</span></div>}
    </aside>
  )

  return (
    <section className="container page">
      <div className="stepper">
        {STEPS.map((s, i) => (
          <div key={s} className={`st ${i < step ? 'done' : ''} ${i === step ? 'cur' : ''}`}>
            <span>{i < step ? <Check size={14} /> : i + 1}</span>{s}
          </div>
        ))}
      </div>

      <div className="checkout-grid">
        <div className="checkout-main">
          {step === 0 && (
            <div className="panel">
              <h2>¿A dónde lo enviamos?</h2>
              <div className="seg three">
                <button className={c.mode === 'nacional' ? 'on' : ''} onClick={() => setC(s => ({ ...s, mode: 'nacional' }))}>Ecuador</button>
                <button className={c.mode === 'intl' ? 'on' : ''} onClick={() => setC(s => ({ ...s, mode: 'intl' }))}>Exterior</button>
                <button className={c.mode === 'local' ? 'on' : ''} onClick={() => setC(s => ({ ...s, mode: 'local' }))}>Retiro en local</button>
              </div>
              <div className="field-row">
                <label className="field"><span>Nombre completo</span><input value={c.name} onChange={set('name')} placeholder="Tu nombre" /></label>
                <label className="field"><span>Celular / WhatsApp</span><input value={c.phone} onChange={set('phone')} inputMode="tel" placeholder="09…" /></label>
              </div>
              <label className="field"><span>Correo (opcional)</span><input value={c.email} onChange={set('email')} inputMode="email" placeholder="para enviarte la factura" /></label>
              {c.mode !== 'local' && (
                <>
                  <div className="field-row">
                    {c.mode === 'nacional' ? (
                      <label className="field"><span>Provincia</span>
                        <select value={c.province} onChange={set('province')}>{PROVINCES.map(([p]) => <option key={p}>{p}</option>)}</select>
                      </label>
                    ) : (
                      <label className="field"><span>País</span>
                        <select value={c.country} onChange={set('country')}>{COUNTRIES.map(p => <option key={p}>{p}</option>)}</select>
                      </label>
                    )}
                    <label className="field"><span>Ciudad</span><input value={c.city} onChange={set('city')} placeholder="Ciudad" /></label>
                  </div>
                  <label className="field"><span>Dirección y referencia</span><input value={c.address} onChange={set('address')} placeholder="Calle, número, referencia" /></label>
                </>
              )}
              <div className="ship-box">
                <div><strong>{zone.label}</strong><small>Entrega estimada: {zone.eta}</small></div>
                <span>{shipCost === 0 ? 'Gratis' : money(shipCost)}</span>
              </div>
              {c.mode === 'intl' && <p className="hint">Courier internacional con número de rastreo. Valor de ejemplo, se cotiza según el país.</p>}
              <button className="btn btn-primary block" disabled={!okShipping} onClick={() => setStep(1)}>Continuar al pago</button>
              {!okShipping && <p className="hint center">Completa tus datos para continuar</p>}
            </div>
          )}

          {step === 1 && (
            <div className="panel">
              <button className="btn-link sm back" onClick={() => setStep(0)}><ChevronLeft size={16} /> Volver a envío</button>
              <h2>Método de pago</h2>
              <div className="pay-methods">
                {[
                  { id: 'card', icon: CreditCard, t: 'Tarjeta', d: 'Crédito o débito' },
                  { id: 'transfer', icon: Landmark, t: 'Transferencia', d: 'Cualquier banco' },
                  { id: 'app', icon: Smartphone, t: 'Billetera móvil', d: 'Pago con QR' },
                ].map(m => (
                  <button key={m.id} className={`pay ${pay === m.id ? 'on' : ''}`} onClick={() => setPay(m.id)}>
                    <m.icon size={22} /><strong>{m.t}</strong><small>{m.d}</small>
                  </button>
                ))}
              </div>

              {pay === 'card' && (
                <>
                  <div className="card-visual">
                    <div className="cv-top"><span>AllkuPets</span><CreditCard size={22} /></div>
                    <div className="cv-num">{card.number || '•••• •••• •••• ••••'}</div>
                    <div className="cv-bottom"><span>{card.name || 'NOMBRE DEL TITULAR'}</span><span>{card.exp}</span></div>
                  </div>
                  <label className="field"><span>Número de tarjeta</span><input value={card.number} onChange={e => setCard(s => ({ ...s, number: e.target.value }))} inputMode="numeric" /></label>
                  <label className="field"><span>Titular</span><input value={card.name} onChange={e => setCard(s => ({ ...s, name: e.target.value.toUpperCase() }))} placeholder="Como aparece en la tarjeta" /></label>
                  <div className="field-row">
                    <label className="field"><span>Vence</span><input value={card.exp} onChange={e => setCard(s => ({ ...s, exp: e.target.value }))} /></label>
                    <label className="field"><span>CVV</span><input value={card.cvv} onChange={e => setCard(s => ({ ...s, cvv: e.target.value }))} inputMode="numeric" /></label>
                  </div>
                </>
              )}
              {pay === 'transfer' && (
                <div className="info-box">
                  <p><strong>Datos para transferencia</strong></p>
                  <p>Banco: <em>(cuenta del negocio)</em><br />Tipo: Ahorros · Nº 00000000<br />Titular: ALLKUPETS EC</p>
                  <button className="upload"><Upload size={18} /> Subir comprobante</button>
                </div>
              )}
              {pay === 'app' && (
                <div className="info-box qr">
                  <div className="qr-code" aria-hidden="true">
                    {Array.from({ length: 81 }).map((_, i) => <span key={i} className={(i * 7 + (i % 5)) % 3 === 0 || [0, 1, 2, 9, 11, 18, 19, 20, 6, 7, 8, 15, 17, 24, 25, 26, 54, 55, 56, 63, 65, 72, 73, 74].includes(i) ? 'b' : ''} />)}
                  </div>
                  <p>Escanea el código con tu app bancaria o billetera móvil para pagar <strong>{money(total)}</strong>.</p>
                </div>
              )}
              <button className="btn btn-primary block" onClick={confirm} disabled={paying}>
                {paying ? <span className="spinner" /> : <Lock size={16} />} {paying ? 'Procesando pago…' : `Pagar ${money(total)}`}
              </button>
              <p className="hint center"><Lock size={12} /> Pago simulado. En la versión final se conecta a una pasarela de pagos certificada.</p>
            </div>
          )}

          {step === 2 && order && (
            <div className="panel success">
              <div className="success-icon"><Check size={34} /></div>
              <h2>¡Gracias por tu compra!</h2>
              <p className="muted">Tu pedido <strong>{order.id}</strong> fue recibido. Te escribiremos por WhatsApp con cada novedad.</p>
              <div className="earned-card">
                <PawPrint size={22} />
                <div><strong>+{order.earned} huellitas</strong><small>Ya están en tu cuenta del Club Allku</small></div>
              </div>
              <Tracker status={order.status} />
              <div className="row-btns">
                <button className="btn btn-ghost" onClick={() => go('rastreo')}>Ver mis pedidos</button>
                <button className="btn btn-primary" onClick={() => go('club')}>Ir al Club Allku</button>
              </div>
            </div>
          )}
        </div>
        {summary}
      </div>
    </section>
  )
}
