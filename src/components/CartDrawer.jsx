import { Minus, Plus, Trash2, Ticket, Truck, ShoppingBag, X } from 'lucide-react'
import { useStore, money } from '../context/StoreContext'
import { FREE_SHIPPING_FROM } from '../data/catalog'

export default function CartDrawer({ go }) {
  const { cartOpen, setCartOpen, cartLines, subtotal, setQty, coupon, cancelCoupon, discountFor, pointsFor } = useStore()
  if (!cartOpen) return null
  const discount = discountFor(subtotal)
  const missing = Math.max(0, FREE_SHIPPING_FROM - (subtotal - discount))
  const pct = Math.min(100, ((subtotal - discount) / FREE_SHIPPING_FROM) * 100)

  return (
    <div className="drawer-backdrop" onClick={() => setCartOpen(false)}>
      <aside className="drawer" onClick={e => e.stopPropagation()} aria-label="Carrito">
        <div className="drawer-head">
          <h3>Tu carrito</h3>
          <button className="icon-btn" onClick={() => setCartOpen(false)} aria-label="Cerrar"><X size={20} /></button>
        </div>

        {cartLines.length === 0 ? (
          <div className="drawer-empty">
            <ShoppingBag size={40} />
            <p>Tu carrito está vacío.</p>
            <button className="btn btn-primary" onClick={() => { setCartOpen(false); go('catalogo') }}>Ver catálogo</button>
          </div>
        ) : (
          <>
            <div className="ship-progress">
              <Truck size={16} />
              <div>
                <small>{missing > 0 ? <>Te faltan <strong>{money(missing)}</strong> para envío nacional gratis</> : <strong>¡Tienes envío nacional gratis!</strong>}</small>
                <div className="bar"><span style={{ width: pct + '%' }} /></div>
              </div>
            </div>

            <div className="drawer-lines">
              {cartLines.map(l => (
                <div className="line" key={l.key}>
                  <img src={l.product.img} alt="" />
                  <div className="line-info">
                    <strong>{l.product.name}</strong>
                    <small>Talla {l.sizeId} · Tejido {l.variant.name}</small>
                    <div className="line-bottom">
                      <div className="qty sm">
                        <button onClick={() => setQty(l.key, l.qty - 1)} aria-label="Menos"><Minus size={14} /></button>
                        <span>{l.qty}</span>
                        <button onClick={() => setQty(l.key, l.qty + 1)} aria-label="Más"><Plus size={14} /></button>
                      </div>
                      <span className="price">{money(l.line)}</span>
                    </div>
                  </div>
                  <button className="icon-btn sm" onClick={() => setQty(l.key, 0)} aria-label="Quitar"><Trash2 size={16} /></button>
                </div>
              ))}
            </div>

            {coupon && (
              <div className="coupon">
                <Ticket size={16} />
                <span><strong>{coupon.name}</strong><small>Canjeado en Club Allku</small></span>
                <button className="btn-link sm" onClick={cancelCoupon}>Quitar</button>
              </div>
            )}

            <div className="drawer-foot">
              <div className="sum-row"><span>Subtotal</span><span>{money(subtotal)}</span></div>
              {discount > 0 && <div className="sum-row accent"><span>Descuento</span><span>−{money(discount)}</span></div>}
              <div className="sum-row muted"><span>Huellitas que ganarás</span><span>+{pointsFor(subtotal - discount)}</span></div>
              <button className="btn btn-primary block" onClick={() => { setCartOpen(false); go('checkout') }}>
                Continuar con el pago
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
