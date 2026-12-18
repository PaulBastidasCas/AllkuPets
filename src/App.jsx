import { useEffect, useState } from 'react'
import { DemoBar, Header, BottomNav, Footer, WhatsAppFab, Toast, Sheet } from './components/Layout'
import Home from './components/Home'
import Catalog from './components/Catalog'
import ProductModal from './components/ProductModal'
import SizeGuide from './components/SizeGuide'
import CartDrawer from './components/CartDrawer'
import Checkout from './components/Checkout'
import CustomOrder from './components/CustomOrder'
import Loyalty from './components/Loyalty'
import Tracking from './components/Tracking'

const VIEWS = ['inicio', 'catalogo', 'medida', 'club', 'rastreo', 'checkout']
const fromHash = () => {
  const h = (typeof window !== 'undefined' && window.location.hash.replace('#/', '').replace('#', '')) || 'inicio'
  return VIEWS.includes(h) ? h : 'inicio'
}

export default function App() {
  const [view, setView] = useState(fromHash)
  const [product, setProduct] = useState(null)
  const [sizesOpen, setSizesOpen] = useState(false)

  useEffect(() => {
    const onHash = () => setView(fromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const go = v => {
    setView(v)
    try { window.history.replaceState(null, '', '#/' + v) } catch { /* vista previa */ }
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' })
  }

  return (
    <>
      <DemoBar />
      <Header view={view} go={go} />
      <main key={view} className="view-enter">
        {view === 'inicio' && <Home go={go} openProduct={setProduct} openSizes={() => setSizesOpen(true)} />}
        {view === 'catalogo' && <Catalog openProduct={setProduct} openSizes={() => setSizesOpen(true)} />}
        {view === 'medida' && <CustomOrder go={go} />}
        {view === 'club' && <Loyalty go={go} />}
        {view === 'rastreo' && <Tracking />}
        {view === 'checkout' && <Checkout go={go} />}
      </main>
      <Footer go={go} />
      <BottomNav view={view} go={go} />
      <WhatsAppFab />

      <Sheet open={!!product} onClose={() => setProduct(null)} title={product?.name} wide hideTitle>
        {product && <ProductModal key={product.id} product={product} onClose={() => setProduct(null)} />}
      </Sheet>
      <Sheet open={sizesOpen} onClose={() => setSizesOpen(false)} title="Guía de tallas">
        <SizeGuide />
      </Sheet>
      <CartDrawer go={go} />
      <Toast />
    </>
  )
}
