import { useState } from 'react'
import { ArrowRight, Hand, Truck, Ruler, ShieldCheck, Globe, Scissors, PawPrint, ChevronDown, Camera } from 'lucide-react'
import { PRODUCTS, IMAGES, FAQ, FREE_SHIPPING_FROM, PALETTES } from '../data/catalog'
import { TejidoBand, PonchoPreview } from './Tejido'
import ProductCard from './ProductCard'

const VALUES = [
  { icon: Hand, title: 'Hecho a mano', desc: 'Tejido andino de Otavalo' },
  { icon: Ruler, title: 'Todas las tallas', desc: 'Del chihuahua al labrador' },
  { icon: Truck, title: 'Envíos a todo Ecuador', desc: `Gratis desde $${FREE_SHIPPING_FROM}` },
  { icon: ShieldCheck, title: 'Pago seguro', desc: 'Tarjeta, transferencia o app' },
]

export default function Home({ go, openProduct, openSizes }) {
  const featured = PRODUCTS.slice(0, 4)
  const [openFaq, setOpenFaq] = useState(0)
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy reveal">
            <span className="eyebrow">Alli shamushka · Otavalo, Ecuador</span>
            <h1>Abrigo andino para quien <em>siempre</em> te acompaña.</h1>
            <p className="lead">
              Ponchos para mascotas tejidos con los diseños de Otavalo, en todas las tallas y colores.
              Ahora puedes pedirlos desde cualquier ciudad del Ecuador y del mundo.
            </p>
            <div className="hero-ctas">
              <button className="btn btn-primary" onClick={() => go('catalogo')}>Ver catálogo <ArrowRight size={18} /></button>
              <button className="btn btn-ghost" onClick={() => go('medida')}><Scissors size={17} /> Diseñar a medida</button>
            </div>
            <div className="hero-trust">
              <div className="avatars">
                {[IMAGES.dog2, IMAGES.dog3, IMAGES.dog5].map((src, i) => <img key={i} src={src} alt="" />)}
              </div>
              <span>Tejido en Otavalo, pensado para su comodidad</span>
            </div>
          </div>
          <div className="hero-media reveal delay-1">
            <div className="hero-img main"><img src={IMAGES.dog4} alt="Yorkshire con poncho andino azul frente a un edificio colonial" /></div>
            <div className="hero-img float"><img src={IMAGES.dog8} alt="Perro con hoodie andino morado" /></div>
            <div className="hero-tag">
              <PawPrint size={16} />
              <span><strong>Club Allku</strong><small>Gana huellitas en cada compra</small></span>
            </div>
          </div>
        </div>
      </section>

      <TejidoBand />

      {/* VALUE PROPS */}
      <section className="container values">
        {VALUES.map(v => (
          <div className="value" key={v.title}>
            <span className="value-icon"><v.icon size={20} /></span>
            <div><strong>{v.title}</strong><small>{v.desc}</small></div>
          </div>
        ))}
      </section>

      {/* FEATURED */}
      <section className="container section">
        <div className="section-head">
          <div>
            <span className="eyebrow">Los más queridos</span>
            <h2>Elige el tejido de tu compañero</h2>
          </div>
          <button className="btn-link" onClick={() => go('catalogo')}>Ver todo <ArrowRight size={16} /></button>
        </div>
        <div className="scroller">
          {featured.map(p => <ProductCard key={p.id} product={p} onOpen={() => openProduct(p)} />)}
        </div>
      </section>

      {/* STORY */}
      <section className="story">
        <div className="container story-grid">
          <div className="story-img"><img src={IMAGES.dog5} alt="Pug con poncho en un puesto de tejidos de Otavalo" /></div>
          <div className="story-copy">
            <span className="eyebrow light">Nuestra historia</span>
            <h2><em>Allku</em> significa perro en kichwa.</h2>
            <p>
              Nacimos entre los tejidos de Otavalo con una idea simple: que nuestras mascotas también lleven
              la identidad de nuestra tierra. Cada poncho combina los diseños tradicionales con un corte pensado
              para que se muevan con comodidad.
            </p>
            <p>
              Una prenda que no encuentras en ningún otro lugar del país — y que ahora puede llegar a tu puerta.
            </p>
            <div className="story-stats">
              <div><strong>6</strong><small>tallas</small></div>
              <div><strong>24</strong><small>provincias</small></div>
              <div><strong>100 %</strong><small>otavaleño</small></div>
            </div>
          </div>
        </div>
      </section>

      {/* TOURIST */}
      <section className="container section tourist">
        <div className="tourist-card">
          <Globe size={28} />
          <div>
            <h3>¿Nos conociste en Otavalo y ya volviste a casa?</h3>
            <p>Pide la talla que te faltó o un poncho nuevo desde tu ciudad. Enviamos a todo Ecuador, Galápagos y al exterior.</p>
          </div>
          <button className="btn btn-dark" onClick={() => go('catalogo')}>Comprar ahora</button>
        </div>
      </section>

      {/* SIZE + CUSTOM */}
      <section className="container section duo">
        <div className="duo-card">
          <span className="value-icon"><Ruler size={20} /></span>
          <h3>¿No sabes su talla?</h3>
          <p>Ingresa el largo de su espalda o su peso y te decimos cuál le queda.</p>
          <button className="btn btn-ghost" onClick={openSizes}>Calcular talla</button>
        </div>
        <div className="duo-card duo-custom">
          <div>
            <span className="value-icon"><Scissors size={20} /></span>
            <h3>Pedidos a medida</h3>
            <p>Elige el tejido, la capucha, el forro y hasta el nombre bordado.</p>
            <button className="btn btn-primary" onClick={() => go('medida')}>Diseñar el suyo</button>
          </div>
          <div className="duo-preview">
            <PonchoPreview colors={PALETTES.inti.colors} hood name="Luna" />
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="container section">
        <div className="section-head">
          <div>
            <span className="eyebrow">Clientes peludos</span>
            <h2>Así lucen nuestros ponchos</h2>
          </div>
        </div>
        <div className="gallery">
          {Object.values(IMAGES).map((src, i) => (
            <figure key={i} className={i === 0 || i === 5 ? 'tall' : ''}><img src={src} alt="Mascota con poncho AllkuPets" loading="lazy" /></figure>
          ))}
        </div>
        <p className="gallery-note"><Camera size={15} /><span>Comparte la foto de tu mascota etiquetando a <strong>@allku.pets</strong> y gana 150 huellitas.</span></p>
      </section>

      {/* CLUB TEASER */}
      <section className="container section">
        <div className="club-teaser">
          <div>
            <span className="eyebrow light">Club Allku</span>
            <h2>Cada compra suma huellitas.</h2>
            <p>Canjéalas por envíos gratis, descuentos y regalos. Sube de nivel hasta ser <strong>Guardián de los Andes</strong>.</p>
            <button className="btn btn-light" onClick={() => go('club')}>Ver mis beneficios <ArrowRight size={18} /></button>
          </div>
          <div className="club-coin"><PawPrint size={54} /></div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container section faq">
        <span className="eyebrow">Preguntas frecuentes</span>
        <h2>Todo lo que necesitas saber</h2>
        <div className="faq-list">
          {FAQ.map(([q, a], i) => (
            <div key={q} className={`faq-item ${openFaq === i ? 'open' : ''}`}>
              <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                {q} <ChevronDown size={18} />
              </button>
              <div className="faq-a"><p>{a}</p></div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
