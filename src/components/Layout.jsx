import { House, LayoutGrid, Scissors, PawPrint, ShoppingBag, Package, Phone, AtSign, MapPin, MessageCircle, X } from 'lucide-react'
import logo from '../assets/logo.png'
import { useStore } from '../context/StoreContext'
import { BUSINESS } from '../data/catalog'
import { TejidoBand } from './Tejido'

export const NAV = [
  { id: 'inicio', label: 'Inicio', icon: House },
  { id: 'catalogo', label: 'Catálogo', icon: LayoutGrid },
  { id: 'medida', label: 'A medida', icon: Scissors },
  { id: 'club', label: 'Club Allku', icon: PawPrint },
  { id: 'rastreo', label: 'Mi pedido', icon: Package },
]

export function DemoBar() {
  return (
    <div className="demo-bar">
      Prototipo de demostración · los pagos y pedidos son simulados
    </div>
  )
}

export function Header({ view, go }) {
  const { cartCount, points, setCartOpen } = useStore()
  return (
    <header className="header">
      <div className="container header-inner">
        <button className="brand" onClick={() => go('inicio')} aria-label="Ir al inicio">
          <img src={logo} alt="" />
          <span>
            <strong>AllkuPets</strong>
            <small>Ponchos andinos · Otavalo</small>
          </span>
        </button>
        <nav className="nav-desktop" aria-label="Principal">
          {NAV.map(n => (
            <button key={n.id} className={view === n.id ? 'active' : ''} onClick={() => go(n.id)}>
              {n.label}
            </button>
          ))}
        </nav>
        <div className="header-actions">
          <button className="points-pill" onClick={() => go('club')} title="Tus huellitas">
            <PawPrint size={15} /> {points}
          </button>
          <button className="icon-btn" onClick={() => setCartOpen(true)} aria-label="Abrir carrito">
            <ShoppingBag size={20} />
            {cartCount > 0 && <span className="badge-count">{cartCount}</span>}
          </button>
        </div>
      </div>
    </header>
  )
}

export function BottomNav({ view, go }) {
  const { cartCount, setCartOpen } = useStore()
  const items = NAV.slice(0, 4)
  return (
    <nav className="bottom-nav" aria-label="Navegación móvil">
      {items.map(n => (
        <button key={n.id} className={view === n.id ? 'active' : ''} onClick={() => go(n.id)}>
          <n.icon size={20} />
          <span>{n.label === 'Club Allku' ? 'Club' : n.label}</span>
        </button>
      ))}
      <button onClick={() => setCartOpen(true)}>
        <span className="bn-cart">
          <ShoppingBag size={20} />
          {cartCount > 0 && <span className="badge-count">{cartCount}</span>}
        </span>
        <span>Carrito</span>
      </button>
    </nav>
  )
}

export function Footer({ go }) {
  const { resetDemo } = useStore()
  return (
    <footer className="footer">
      <TejidoBand colors={['#1F2427', '#9E2B3F', '#C8862F', '#3A4549']} height={18} />
      <div className="container footer-grid">
        <div>
          <div className="brand brand-light">
            <img src={logo} alt="" />
            <span><strong>AllkuPets</strong><small>{BUSINESS.legal}</small></span>
          </div>
          <p className="muted-light">
            <em>Allku</em> significa perro en kichwa. Ponchos andinos para mascotas, tejidos en Otavalo con la identidad de nuestra tierra.
          </p>
        </div>
        <div>
          <h4>Tienda</h4>
          <button onClick={() => go('catalogo')}>Catálogo</button>
          <button onClick={() => go('medida')}>Pedidos a medida</button>
          <button onClick={() => go('club')}>Club Allku</button>
          <button onClick={() => go('rastreo')}>Rastrear pedido</button>
        </div>
        <div>
          <h4>Contacto</h4>
          <p><Phone size={14} /> {BUSINESS.phones.join(' / ')}</p>
          <p><AtSign size={14} /> allku.pets</p>
          <p><MapPin size={14} /> {BUSINESS.city}</p>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 AllkuPets · Prototipo desarrollado por {BUSINESS.developer}</span>
        <button className="link-light" onClick={resetDemo}>Reiniciar demo</button>
      </div>
    </footer>
  )
}

export function WhatsAppFab() {
  const msg = encodeURIComponent('¡Hola AllkuPets! Quisiera información sobre los ponchos 🐶')
  return (
    <a className="wa-fab" href={`https://wa.me/${BUSINESS.whatsapp}?text=${msg}`} target="_blank" rel="noreferrer" aria-label="Escribir por WhatsApp">
      <MessageCircle size={24} />
    </a>
  )
}

export function Toast() {
  const { toast } = useStore()
  if (!toast) return null
  return <div key={toast.id} className={`toast toast-${toast.tone}`} role="status">{toast.msg}</div>
}

export function Sheet({ open, onClose, children, title, wide = false, hideTitle = false }) {
  if (!open) return null
  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div className={`sheet ${wide ? 'sheet-wide' : ''}`} onClick={e => e.stopPropagation()} role="dialog" aria-modal="true" aria-label={title}>
        <div className="sheet-head">
          <span className="sheet-grip" />
          {title && !hideTitle && <h3>{title}</h3>}
          <button className="icon-btn" onClick={onClose} aria-label="Cerrar"><X size={20} /></button>
        </div>
        <div className="sheet-body">{children}</div>
      </div>
    </div>
  )
}
