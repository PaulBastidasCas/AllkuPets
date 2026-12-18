# AllkuPets — Prototipo de tienda web

Prototipo funcional (React + Vite) de la tienda en línea de **AllkuPets**, ponchos andinos para mascotas tejidos en Otavalo.

> Todo lo que se ve es de demostración: pagos, pedidos, precios, costos de envío y puntos son simulados o referenciales.

## Cómo ejecutarlo

```bash
npm install
npm run dev          # servidor local en http://localhost:5173
npm run build        # build para Vercel / Netlify (carpeta dist/)
npm run build:single # un solo index.html autocontenido (carpeta dist-single/)
```

Desplegar en Vercel: importar el repositorio → framework **Vite** → build `npm run build` → output `dist`.

## Módulos

| Vista | Archivo | Qué hace |
|---|---|---|
| Inicio | `src/components/Home.jsx` | Hero, propuesta de valor, destacados, historia, turistas, galería, Club, FAQ |
| Catálogo | `src/components/Catalog.jsx` | Búsqueda, filtros por tipo y tono, orden por precio |
| Ficha de producto | `src/components/ProductModal.jsx` | Tejidos (variantes), 6 tallas con precio por talla, guía integrada, cantidad |
| Guía de tallas | `src/components/SizeGuide.jsx` | Diagrama de medición, recomendador por medidas o peso, tabla |
| Carrito | `src/components/CartDrawer.jsx` | Cantidades, barra de envío gratis, cupón del Club, huellitas a ganar |
| Checkout | `src/components/Checkout.jsx` | Envío (24 provincias, exterior, retiro), pago (tarjeta, transferencia, QR), confirmación |
| A medida | `src/components/CustomOrder.jsx` | Asistente de 4 pasos con vista previa del diseño y precio estimado |
| Club Allku | `src/components/Loyalty.jsx` | Huellitas, niveles, recompensas canjeables, perfil de la mascota, referidos |
| Mi pedido | `src/components/Tracking.jsx` | Rastreo por código (prueba con `AP-1027`) e historial |

## Dónde se cambian los datos

Todo el contenido editable está en **`src/data/catalog.js`**: productos, precios, tallas, zonas y costos de envío, niveles, recompensas y preguntas frecuentes.  
El estado (carrito, puntos, pedidos) vive en `src/context/StoreContext.jsx` y se guarda en el navegador (`localStorage`). El botón **Reiniciar demo** del pie de página lo devuelve a cero.

## Stack

React 18 · Vite 5 · lucide-react (íconos) · CSS propio (sin framework) · Fraunces + Inter (fuentes incluidas en el proyecto).
Los motivos de tejido andino se generan en SVG (`src/components/Tejido.jsx`).

---
Prototipo desarrollado por Paul — Ingeniería de Software, UTN.
