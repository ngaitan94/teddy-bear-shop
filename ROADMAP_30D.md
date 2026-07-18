# Teddy Bear Shop — Roadmap 30 Días (Agentes IA)

Objetivo: **MVP funcional con 10+ pedidos piloto reales.**

---

## Semana 1 — Fundación ✅ COMPLETADO

### Branding y diseño — UX/UI Agent
- [x] Definir identidad visual (paleta, tipografía, logo)
- [x] Diseño de landing page
- [x] Diseño del flujo de grabación de voz
- [x] Diseño de packaging básico y premium

### Setup técnico — Founding Engineer Agent
- [x] Inicializar proyecto Astro + Tailwind + React
- [x] Configurar Supabase (DB, Storage, Auth)
- [x] Despliegue automático en Vercel
- [ ] Dominio `.cl` para producción (TED-21)

---

## Semana 2 — Core funcional ✅ COMPLETADO

### Tienda
- [x] Landing page pública (catálogo de peluches)
- [x] Página de producto con selector de variantes
- [x] Carrito de compras funcional (drawer + página completa)

### Grabación de voz
- [x] Módulo de grabación web (MediaRecorder + Web Audio API)
- [x] Previsualización y regrabación
- [x] Límite de 10 segundos con indicador visual
- [x] Compresión y upload a Supabase Storage

---

## Semana 3 — Checkout y pagos ✅ COMPLETADO

- [x] Checkout: formulario de envío (CLP, regiones de Chile)
- [x] Integración Webpay / Mercado Pago / Transferencia (UI lista)
- [x] Confirmación de pedido con order number
- [x] API orders lista

---

## Semana 4 — Lanzamiento (ACTUAL)

### QA — QA/Fix Agent (TED-15)
- [ ] QA de grabación de voz cross-browser
- [ ] QA de checkout en sandbox
- [ ] QA de flujo completo mobile

### Seguridad — Pentesting Agent (TED-16)
- [ ] Auditoría de subida de audio
- [ ] Revisión RLS Supabase
- [ ] Escaneo de vulnerabilidades
- [ ] Informe de hallazgos

### Marketing — Marketing Content Agent (TED-17)
- [ ] Copy de landing page y producto
- [ ] Contenido campaña lanzamiento (RRSS, ads)
- [ ] Emails transaccionales

### Backend pendiente — Founding Engineer Agent (TED-18, TED-19)
- [ ] Webhook de pago y actualización de órdenes
- [ ] API contacto
- [ ] Panel admin de pedidos

### Operaciones (CEO - TED-20, TED-21)
- [x] Definir costos, márgenes y precio final (COSTOS_MARGENES_PRECIOS.md)
- [ ] Dominio .cl para producción (teddybearshop.cl)
- [ ] Pedido de muestra a proveedor (3-5 unidades)
- [ ] Campaña de lanzamiento (IG/TikTok + email)
- [ ] 10+ pedidos reales + NPS > 60

---

## Hitos clave

| Día | Hito | Responsable | Estado |
|-----|------|-------------|--------|
| 2 | Proyecto corriendo en Vercel | Founding Engineer | ✅ |
| 5 | Diseño de landing aprobado | UX/UI Agent | ✅ |
| 10 | Grabación de voz funcional | Founding Engineer | ✅ |
| 15 | Checkout + pago integrado | Founding Engineer | ✅ |
| 20 | Auditoría de seguridad completa | Pentesting Agent | 🔄 Pendiente |
| 25 | Contenido de lanzamiento listo | Marketing Agent | 🔄 Pendiente |
| 30 | 10+ pedidos + NPS | CEO + Equipo | 🔄 Pendiente |
