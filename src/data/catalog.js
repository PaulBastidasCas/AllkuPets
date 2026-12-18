// ─────────────────────────────────────────────────────────────
//  Datos del prototipo. Todo lo que está aquí (precios, nombres,
//  costos de envío, puntos) es REFERENCIAL y se ajusta con el negocio.
// ─────────────────────────────────────────────────────────────
import dog1 from '../assets/dog1.jpg'
import dog2 from '../assets/dog2.jpg'
import dog3 from '../assets/dog3.jpg'
import dog4 from '../assets/dog4.jpg'
import dog5 from '../assets/dog5.jpg'
import dog6 from '../assets/dog6.jpg'
import dog7 from '../assets/dog7.jpg'
import dog8 from '../assets/dog8.jpg'

export const BUSINESS = {
  name: 'AllkuPets',
  legal: 'ALLKUPETS EC',
  city: 'Otavalo, Imbabura — Ecuador',
  instagram: '@allku.pets',
  phones: ['0939619894', '0997284551'],
  whatsapp: '593939619894',
  developer: 'Paul · Ingeniería de Software UTN',
}

export const IMAGES = { dog1, dog2, dog3, dog4, dog5, dog6, dog7, dog8 }

// Paletas de tejido (se usan para las muestras SVG de cada variante)
export const PALETTES = {
  imbabura: { name: 'Imbabura', colors: ['#5B2A6E', '#D6337A', '#F2C14E', '#1F6E8C'] },
  cotacachi: { name: 'Cotacachi', colors: ['#7A1E2C', '#F4EDE4', '#C23A4B', '#2B2B2B'] },
  inti: { name: 'Inti Raymi', colors: ['#E4572E', '#F3A712', '#29BF12', '#2E86AB'] },
  mojanda: { name: 'Mojanda', colors: ['#1B3A6B', '#E8E2D6', '#C8302E', '#3C91E6'] },
  peguche: { name: 'Peguche', colors: ['#1E1E1E', '#E9DFC7', '#8A6A3B', '#F4EFE6'] },
  cuicocha: { name: 'Cuicocha', colors: ['#111111', '#F2F2F2', '#6B6B6B', '#FFFFFF'] },
  lechero: { name: 'Lechero', colors: ['#21405A', '#E94F37', '#F6C344', '#3FA7D6'] },
  yamor: { name: 'Yamor', colors: ['#8E3B8F', '#F06EA9', '#F7B32B', '#4CB5AE'] },
  andes: { name: 'Andes', colors: ['#4A5D5A', '#D9CBB0', '#9C3D2E', '#E6DCC8'] },
  chakana: { name: 'Chakana', colors: ['#2C2A4A', '#F28F3B', '#C8553D', '#F2E8CF'] },
}

export const TONES = [
  { id: 'multicolor', label: 'Multicolor', dot: 'conic-gradient(#E4572E,#F3A712,#29BF12,#2E86AB,#8E3B8F,#E4572E)' },
  { id: 'magenta', label: 'Magenta / morado', dot: '#B3307A' },
  { id: 'rojo', label: 'Rojo vino', dot: '#8C2233' },
  { id: 'azul', label: 'Azules', dot: '#24508F' },
  { id: 'neutro', label: 'Blanco y negro', dot: 'linear-gradient(135deg,#111 50%,#eee 50%)' },
]

export const PRODUCTS = [
  {
    id: 'imbabura', name: 'Poncho Imbabura', type: 'Poncho', price: 18, img: dog1,
    tones: ['magenta', 'multicolor'], badge: 'Más vendido',
    blurb: 'Rombos andinos en magenta y morado, con ribete negro reforzado. El clásico de la casa.',
    variants: ['imbabura', 'yamor', 'chakana'],
  },
  {
    id: 'cotacachi', name: 'Poncho Cotacachi', type: 'Poncho', price: 16, img: dog2,
    tones: ['rojo'], badge: null,
    blurb: 'Rojo vino con escalonados blancos. Elegante, liviano e ideal para razas pequeñas.',
    variants: ['cotacachi', 'andes', 'peguche'],
  },
  {
    id: 'inti', name: 'Poncho Arcoíris Inti', type: 'Poncho', price: 20, img: dog3,
    tones: ['multicolor'], badge: 'Edición fiesta',
    blurb: 'Todos los colores del Inti Raymi en una sola prenda. Para mascotas que no pasan desapercibidas.',
    variants: ['inti', 'yamor', 'lechero'],
  },
  {
    id: 'mojanda', name: 'Poncho Mojanda', type: 'Poncho', price: 18, img: dog4,
    tones: ['azul', 'multicolor'], badge: null,
    blurb: 'Azul profundo con detalles rojos y blancos, inspirado en las lagunas de Mojanda.',
    variants: ['mojanda', 'lechero', 'chakana'],
  },
  {
    id: 'peguche', name: 'Poncho Peguche', type: 'Poncho', price: 17, img: dog5,
    tones: ['neutro'], badge: null,
    blurb: 'Tonos tierra y negro con grecas tradicionales. Sobrio y combinable con cualquier correa.',
    variants: ['peguche', 'andes', 'cuicocha'],
  },
  {
    id: 'cuicocha', name: 'Poncho Cuicocha', type: 'Poncho', price: 19, img: dog6,
    tones: ['neutro'], badge: 'Nuevo',
    blurb: 'Blanco y negro de alto contraste con figuras geométricas. Un tejido con mucha personalidad.',
    variants: ['cuicocha', 'peguche', 'mojanda'],
  },
  {
    id: 'lechero', name: 'Hoodie Lechero', type: 'Hoodie', price: 22, img: dog7,
    tones: ['azul', 'multicolor'], badge: null,
    blurb: 'Versión con capucha para los días de páramo. Azul con franjas de colores vivos.',
    variants: ['lechero', 'mojanda', 'inti'],
  },
  {
    id: 'yamor', name: 'Hoodie Yamor', type: 'Hoodie', price: 24, img: dog8,
    tones: ['magenta', 'multicolor'], badge: 'Abrigador',
    blurb: 'Capucha y cuerpo completo en morados, rosas y amarillos. Pensado para razas medianas y grandes.',
    variants: ['yamor', 'imbabura', 'inti'],
  },
]

// Guía de tallas (referencial: reemplazar con la tabla oficial del negocio)
export const SIZES = [
  { id: 'XS', back: [20, 25], chest: [30, 36], weight: [1, 3], breeds: 'Chihuahua, Yorkie mini, gatos', extra: 0 },
  { id: 'S', back: [26, 31], chest: [37, 44], weight: [3, 6], breeds: 'Pekinés, Yorkshire, Poodle toy', extra: 0 },
  { id: 'M', back: [32, 37], chest: [45, 52], weight: [6, 10], breeds: 'Westie, Pug, Shih Tzu', extra: 0 },
  { id: 'L', back: [38, 44], chest: [53, 62], weight: [10, 16], breeds: 'Beagle, Cocker, Schnauzer', extra: 3 },
  { id: 'XL', back: [45, 52], chest: [63, 74], weight: [16, 25], breeds: 'Border Collie, Bulldog', extra: 5 },
  { id: 'XXL', back: [53, 62], chest: [75, 88], weight: [25, 40], breeds: 'Labrador, Golden', extra: 7 },
]

export function recommendSize({ back, chest, weight }) {
  const b = Number(back), c = Number(chest), w = Number(weight)
  if (b || c) {
    // se elige la talla más grande que pida cualquiera de las dos medidas
    const idx = (val, key) => {
      if (!val) return -1
      const i = SIZES.findIndex(s => val <= s[key][1])
      return i === -1 ? SIZES.length - 1 : i
    }
    const i = Math.max(idx(b, 'back'), idx(c, 'chest'))
    return SIZES[Math.max(i, 0)]
  }
  if (w) {
    const i = SIZES.findIndex(s => w <= s.weight[1])
    return SIZES[i === -1 ? SIZES.length - 1 : i]
  }
  return null
}

export const priceFor = (product, sizeId) =>
  product.price + (SIZES.find(s => s.id === sizeId)?.extra ?? 0)

// Envíos (valores de ejemplo)
export const FREE_SHIPPING_FROM = 45
export const ZONES = {
  local: { label: 'Retiro en el local (Otavalo)', cost: 0, eta: 'Hoy mismo' },
  imbabura: { label: 'Imbabura', cost: 2.5, eta: '24 horas' },
  sierra: { label: 'Sierra', cost: 4.5, eta: '24 – 48 horas' },
  costa: { label: 'Costa', cost: 5.5, eta: '48 horas' },
  amazonia: { label: 'Amazonía', cost: 6.5, eta: '48 – 72 horas' },
  galapagos: { label: 'Galápagos', cost: 12, eta: '4 – 6 días' },
  intl: { label: 'Internacional', cost: 28, eta: '7 – 12 días hábiles' },
}

export const PROVINCES = [
  ['Azuay', 'sierra'], ['Bolívar', 'sierra'], ['Cañar', 'sierra'], ['Carchi', 'sierra'],
  ['Chimborazo', 'sierra'], ['Cotopaxi', 'sierra'], ['El Oro', 'costa'], ['Esmeraldas', 'costa'],
  ['Galápagos', 'galapagos'], ['Guayas', 'costa'], ['Imbabura', 'imbabura'], ['Loja', 'sierra'],
  ['Los Ríos', 'costa'], ['Manabí', 'costa'], ['Morona Santiago', 'amazonia'], ['Napo', 'amazonia'],
  ['Orellana', 'amazonia'], ['Pastaza', 'amazonia'], ['Pichincha', 'sierra'], ['Santa Elena', 'costa'],
  ['Santo Domingo de los Tsáchilas', 'costa'], ['Sucumbíos', 'amazonia'], ['Tungurahua', 'sierra'],
  ['Zamora Chinchipe', 'amazonia'],
]

export const COUNTRIES = ['Estados Unidos', 'España', 'Colombia', 'Perú', 'Canadá', 'Alemania', 'Otro país']

// Club Allku — programa de fidelidad
export const POINTS_PER_DOLLAR = 10
export const LEVELS = [
  { id: 'cachorro', name: 'Cachorro', min: 0, mult: 1, perks: ['10 huellitas por cada $1', 'Acceso a lanzamientos'] },
  { id: 'explorador', name: 'Explorador', min: 500, mult: 1.25, perks: ['+25 % de huellitas', 'Regalo en el cumpleaños de tu mascota'] },
  { id: 'guardian', name: 'Guardián de los Andes', min: 1500, mult: 1.5, perks: ['+50 % de huellitas', 'Envío nacional gratis siempre', 'Diseños exclusivos'] },
]

export const REWARDS = [
  { id: 'envio', name: 'Envío nacional gratis', cost: 300, kind: 'shipping', value: 0, desc: 'Para tu próximo pedido dentro de Ecuador' },
  { id: 'cinco', name: '$5 de descuento', cost: 450, kind: 'amount', value: 5, desc: 'En compras desde $20' },
  { id: 'diez', name: '10 % de descuento', cost: 600, kind: 'percent', value: 10, desc: 'En todo tu carrito' },
  { id: 'bandana', name: 'Bandana andina gratis', cost: 900, kind: 'gift', value: 0, desc: 'Se agrega de regalo a tu pedido' },
]

export const EARN_WAYS = [
  { id: 'buy', icon: 'ShoppingBag', title: 'Compra', pts: '10 por $1', desc: 'En la tienda web o en el local' },
  { id: 'bday', icon: 'Cake', title: 'Cumpleaños de tu mascota', pts: '+100', desc: 'Registra la fecha una sola vez' },
  { id: 'photo', icon: 'Camera', title: 'Comparte su foto', pts: '+150', desc: 'Etiqueta a @allku.pets con su poncho' },
  { id: 'ref', icon: 'Users', title: 'Invita a un amigo', pts: '+200', desc: 'Cuando hace su primera compra' },
]

export const FAQ = [
  ['¿Cómo sé qué talla le queda a mi mascota?', 'Mide el largo de su espalda (desde la base del cuello hasta el inicio de la cola) y el contorno del pecho. Ingresa esas medidas en la guía de tallas y te recomendamos la talla ideal. Si está entre dos tallas, elige la mayor.'],
  ['¿Hacen envíos a todo el país?', 'Sí, a las 24 provincias, incluida Galápagos. En Imbabura llega en unas 24 horas. Desde $45 el envío nacional es gratis.'],
  ['¿Puedo comprar desde el extranjero?', 'Sí. Si nos visitaste en Otavalo y ya volviste a tu país, puedes pedir desde la web y lo enviamos por courier internacional.'],
  ['¿Y si la talla no le queda?', 'Puedes cambiarla dentro de los 15 días siguientes, siempre que la prenda esté sin uso.'],
  ['¿Cómo lo lavo?', 'A mano, con agua fría y jabón suave. Secar a la sombra para que los colores del tejido se mantengan vivos.'],
]

export const SEED_ORDERS = [
  {
    id: 'AP-1027', date: '2026-12-12', status: 2, total: 39.5, city: 'Quito, Pichincha',
    items: [{ name: 'Poncho Mojanda', size: 'S', variant: 'Mojanda', qty: 1 }, { name: 'Poncho Cotacachi', size: 'XS', variant: 'Cotacachi', qty: 1 }],
  },
]

export const ORDER_STEPS = [
  { title: 'Pedido recibido', desc: 'Confirmamos tu pago' },
  { title: 'En preparación', desc: 'Revisamos y empacamos tu tejido en Otavalo' },
  { title: 'En camino', desc: 'Entregado a la empresa de envíos' },
  { title: 'Entregado', desc: '¡A estrenar!' },
]
