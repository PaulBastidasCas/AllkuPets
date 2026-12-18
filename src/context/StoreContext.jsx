import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react'
import {
  PRODUCTS, PALETTES, LEVELS, REWARDS, POINTS_PER_DOLLAR, SEED_ORDERS, priceFor,
} from '../data/catalog'

const StoreContext = createContext(null)
const KEY = 'allkupets-demo-v1'

function load() {
  try {
    const raw = window.localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

const DEFAULT = {
  cart: [],
  points: 420,
  lifetime: 420,
  coupon: null,
  orders: SEED_ORDERS,
  customRequests: [],
  pet: { name: 'Luna', breed: 'Yorkshire', birthday: '', size: 'S' },
  claimed: [],
}

export function StoreProvider({ children }) {
  const [state, setState] = useState(() => ({ ...DEFAULT, ...(load() || {}) }))
  const [toast, setToast] = useState(null)
  const [cartOpen, setCartOpen] = useState(false)

  useEffect(() => {
    try { window.localStorage.setItem(KEY, JSON.stringify(state)) } catch { /* vista previa sin almacenamiento */ }
  }, [state])

  const notify = useCallback((msg, tone = 'ok') => {
    setToast({ msg, tone, id: Date.now() })
  }, [])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 2600)
    return () => clearTimeout(t)
  }, [toast])

  const level = useMemo(() => {
    let current = LEVELS[0]
    for (const l of LEVELS) if (state.lifetime >= l.min) current = l
    const next = LEVELS[LEVELS.indexOf(current) + 1] || null
    return { current, next }
  }, [state.lifetime])

  const addToCart = (productId, sizeId, variantId, qty = 1) => {
    const key = `${productId}-${sizeId}-${variantId}`
    setState(s => {
      const exists = s.cart.find(i => i.key === key)
      const cart = exists
        ? s.cart.map(i => (i.key === key ? { ...i, qty: i.qty + qty } : i))
        : [...s.cart, { key, productId, sizeId, variantId, qty }]
      return { ...s, cart }
    })
    notify('Agregado al carrito')
  }

  const setQty = (key, qty) =>
    setState(s => ({
      ...s,
      cart: qty <= 0 ? s.cart.filter(i => i.key !== key) : s.cart.map(i => (i.key === key ? { ...i, qty } : i)),
    }))

  const cartLines = useMemo(
    () =>
      state.cart.map(i => {
        const product = PRODUCTS.find(p => p.id === i.productId)
        const unit = priceFor(product, i.sizeId)
        return { ...i, product, unit, variant: PALETTES[i.variantId], line: unit * i.qty }
      }),
    [state.cart]
  )
  const subtotal = cartLines.reduce((a, l) => a + l.line, 0)
  const cartCount = state.cart.reduce((a, i) => a + i.qty, 0)

  const discountFor = (sub, coupon = state.coupon) => {
    if (!coupon) return 0
    if (coupon.kind === 'amount') return sub >= 20 ? coupon.value : 0
    if (coupon.kind === 'percent') return +(sub * coupon.value / 100).toFixed(2)
    return 0
  }

  const pointsFor = amount => Math.floor(amount * POINTS_PER_DOLLAR * level.current.mult)

  const redeem = rewardId => {
    const r = REWARDS.find(x => x.id === rewardId)
    if (!r) return
    if (state.points < r.cost) return notify('Aún no tienes suficientes huellitas', 'warn')
    if (state.coupon) return notify('Ya tienes un beneficio activo en tu carrito', 'warn')
    setState(s => ({ ...s, points: s.points - r.cost, coupon: r }))
    notify(`¡Canjeado! "${r.name}" se aplicará en tu carrito`)
  }

  const cancelCoupon = () =>
    setState(s => ({ ...s, points: s.points + (s.coupon?.cost || 0), coupon: null }))

  const claim = (id, pts, msg) => {
    if (state.claimed.includes(id)) return notify('Ya sumaste estas huellitas', 'warn')
    setState(s => ({ ...s, points: s.points + pts, lifetime: s.lifetime + pts, claimed: [...s.claimed, id] }))
    notify(msg || `+${pts} huellitas`)
  }

  const placeOrder = ({ total, shipping, customer, payment }) => {
    const id = `AP-${Math.floor(2000 + Math.random() * 7000)}`
    const earned = pointsFor(total - shipping.cost)
    const order = {
      id,
      date: new Date().toISOString().slice(0, 10),
      status: 0,
      total,
      city: customer.city,
      payment,
      earned,
      items: cartLines.map(l => ({ name: l.product.name, size: l.sizeId, variant: l.variant.name, qty: l.qty })),
    }
    setState(s => ({
      ...s,
      cart: [],
      coupon: null,
      points: s.points + earned,
      lifetime: s.lifetime + earned,
      orders: [order, ...s.orders],
    }))
    return order
  }

  const addCustomRequest = req => {
    const id = `AP-MED-${Math.floor(100 + Math.random() * 900)}`
    setState(s => ({ ...s, customRequests: [{ ...req, id }, ...s.customRequests] }))
    return id
  }

  const updatePet = pet => setState(s => ({ ...s, pet: { ...s.pet, ...pet } }))
  const resetDemo = () => { setState(DEFAULT); notify('Demo reiniciada') }

  const value = {
    ...state, level, cartLines, subtotal, cartCount, toast, cartOpen, setCartOpen,
    addToCart, setQty, discountFor, pointsFor, redeem, cancelCoupon, claim, placeOrder,
    addCustomRequest, updatePet, resetDemo, notify,
  }
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export const useStore = () => useContext(StoreContext)
export const money = n => `$${Number(n).toFixed(2)}`
