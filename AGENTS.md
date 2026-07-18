# Teddy Bear Shop — Infraestructura

## Development

```bash
astro dev            # servidor de desarrollo
astro build          # build + typecheck
astro preview        # preview del build
```

## Stack

- **Runtime**: Astro 5 + SSR (server mode)
- **Adapter**: @astrojs/vercel (serverless)
- **Database**: Supabase PostgreSQL (proyecto: `teddy-bear-shop`, ref: `punmkzujvuhtospkywoq`)
- **Storage**: Supabase Storage, bucket `audio_messages` (privado, 5MB máx, solo audio)
- **Hosting**: Vercel

## Supabase

- **URL**: `https://punmkzujvuhtospkywoq.supabase.co`
- **Client**: `src/lib/supabase.ts` — exporta cliente tipado (`supabase`) y tipos `Tables`
- **Anon Key**: en `.env` como `VITE_SUPABASE_ANON_KEY`

### Tablas existentes

| Tabla | Descripción |
|---|---|
| `products` | Productos (3 peluches seed) |
| `product_variants` | Variantes (talla/color) |
| `packaging_options` | 3 opciones de empaque seed |
| `orders` | Órdenes con estados y datos de envío |
| `order_items` | Items por orden |
| `audio_messages` | Metadatos de audios subidos |

### Storage

- Bucket `audio_messages` (privado, solo server-side upload)
- Límite: 5MB
- MIME: webm, mp4, mpeg, ogg, wav

## Variables de Entorno

| Variable | Descripción |
|---|---|
| `VITE_SUPABASE_URL` | URL del proyecto Supabase |
| `VITE_SUPABASE_ANON_KEY` | Anon key pública |

## Vercel

- El adapter @astrojs/vercel ya está configurado en `astro.config.mjs`
- Modo `server` con ISR (revalidate cada 60s en landing)
- Desplegar conectando repo en vercel.com — las variables de entorno se configuran en el dashboard

## Pages existentes

| Ruta | Estado |
|---|---|
| `/` | Landing page completa |
| `/peluches` | Catálogo de productos |
| `/producto/[id]` | Detalle de producto con variantes y packaging |
| `/personalizar` | Selector de producto + grabador de voz + carrito |
| `/como-funciona` | Página informativa con FAQ |
| `/carrito` | Carrito de compras con resumen |
| `/checkout` | Checkout con formulario de envío, pago modal y confirmación |
| `/pedido/[orderNumber]` | Confirmación de pedido post-compra |
| `/contacto` | Formulario de contacto + info |
| `/terminos-y-condiciones` | Términos legales |

## Pendientes para agentes (post-aprobación)

| Issue | Título | Agente |
|---|---|---|
| TED-18 | Webhook de pago + API contacto | Founding Engineer |
| TED-19 | Panel admin de pedidos | Founding Engineer |
| TED-15 | QA grabación voz + checkout | QA/Fix Agent |
| TED-16 | Auditoría seguridad | Pentesting Agent |
| TED-17 | Contenido lanzamiento | Marketing Agent |
| TED-20 | Costos y pricing | CEO |
| TED-21 | Dominio .cl + muestra proveedor | CEO |
