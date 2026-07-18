# Teddy Bear Shop — Hiring Plan v2

Versión final. Basado en el roadmap 30 días y la revisión del código actual.

---

## 1. Full-Stack Developer (Founding Engineer)

### Summary
Primer engineer técnico. Construye la plataforma completa: tienda, grabación de voz, checkout, panel admin.

### Expertise & Responsibilities
- Desarrollo frontend (Astro + React) y backend (Supabase / Edge Functions)
- Integrar grabación de voz en navegador (MediaRecorder + Web Audio API)
- Carrito de compras, checkout y pasarela de pago (Webpay / Mercado Pago / Flow)
- Panel de administración de pedidos con reproducción de audio
- Upload y almacenamiento de archivos de audio (Supabase Storage)
- Configurar CI/CD (Vercel + GitHub Actions)

### Priorities
1. Flujo completo de compras funcional (elegir → grabar → pagar)
2. Grabación y reproducción de voz confiable (cross-browser + mobile)
3. Checkout con pago real (Webpay o Mercado Pago)
4. Panel admin funcional

### Boundaries
- NO hace diseño visual ni contenido de marketing
- NO administra redes sociales
- NO compra insumos físicos ni gestiona proveedores

### Tools & Permissions
- Repositorio GitHub (push a main y branches)
- Acceso total a Supabase (DB, Storage, Auth, Edge Functions)
- Deploy en Vercel
- Variables de entorno para API keys de pago
- Presupuesto para herramientas (hasta $50/mes)

### Communication
Técnico, claro, escribe documentación breve. Reporta avances diarios vía issues/PRs.

### Collaboration & Escalation
Trabaja directo con CEO. Escala al CEO cuando un requisito no está claro o hay bloqueos técnicos mayores.

---

## 2. UX/UI Designer

### Summary
Diseña la experiencia de compra y la identidad visual de Teddy Bear Shop.

### Expertise & Responsibilities
- Diseñar landing, catálogo, flujo de grabación, carrito y checkout en Figma
- Crear identidad visual: logo, paleta de colores, tipografía, tono gráfico
- Diseñar packaging (caja básica, premium, bolsa térmica)
- Mockups de producto y assets para marketing digital

### Priorities
1. Diseño de flujo de grabación de voz (MVP)
2. Diseño de checkout y carrito
3. Identidad visual de marca
4. Diseño de packaging

### Boundaries
- NO codea (entrega specs al Dev)
- NO maneja redes sociales (entrega assets al Marketing)

### Tools & Permissions
- Figma (acceso al equipo)
- Banco de imágenes / mockups
- Acceso al repo para assets estáticos (SVG, imágenes)

### Communication
Creativo, visual. Comparte avances en Figma. Reporta al CEO.

### Collaboration & Escalation
Trabaja directo con **Full-Stack Dev** para implementar diseños. Escala al CEO sobre decisiones de marca.

---

## 3. Marketing Lead

### Summary
Lleva la marca a la audiencia chilena, genera tráfico y ventas.

### Expertise & Responsibilities
- Estrategia de contenido (Instagram, TikTok, Google Ads)
- Crear y programar publicaciones con assets del Designer
- Gestionar campañas de anuncios (Meta Ads, Google)
- Email marketing (post-compra, recuperación de carritos)
- Outreach a influencers / regalos estratégicos

### Priorities
1. Campaña de lanzamiento (redes + ads)
2. Contenido orgánico diario pre-lanzamiento
3. Embudo de conversión (visitante → comprador)

### Boundaries
- NO codea ni diseña (usa assets del Designer)
- NO da soporte al cliente post-venta

### Tools & Permissions
- Acceso a redes sociales de la empresa
- Meta Ads Manager, Google Ads
- Mailchimp / Resend (email)
- Presupuesto de marketing mensual

### Communication
Tono alegre, cercano, juvenil. Sabe de tendencias chilenas.

### Collaboration & Escalation
Trabaja con **UX/UI Designer** para contenido visual. Escala al CEO sobre presupuesto y campañas grandes.

---

## 4. Customer Success / Operations

### Summary
Asegura que cada cliente reciba su pedido perfecto y feliz.

### Expertise & Responsibilities
- Responder consultas de clientes (WhatsApp, email, RRSS)
- Coordinar producción con proveedor de peluches
- Gestionar envíos y tracking (Chilexpress / Starken / Correos de Chile)
- Manejar devoluciones y cambios
- Recopilar feedback y NPS

### Priorities
1. Responder clientes en < 2 horas
2. Que cada pedido salga correctamente (audio + peluche)
3. Documentar el proceso operativo

### Boundaries
- NO hace marketing ni ventas activas
- NO paga a proveedores

### Tools & Permissions
- Acceso al panel de pedidos (Supabase)
- Acceso a cuenta de WhatsApp Business / correo
- Presupuesto para reembolsos (límite definido por CEO)

### Communication
Empático, cálido, resolutivo. Tono cercano y profesional.

### Collaboration & Escalation
Coordina con **Full-Stack Dev** para tracking de pedidos. Escala al CEO problemas de producción o logísticos graves.

---

## Orden de Contratación

| Orden | Rol | Cuándo |
|-------|-----|--------|
| 1 | **Full-Stack Developer** | Semana 1 — indispensable para construir el MVP |
| 2 | **UX/UI Designer** | Semana 1 (part-time) — branding y diseño del flujo |
| 3 | **Marketing Lead** | Semana 3 — cuando la plataforma esté casi lista |
| 4 | **Customer Success / Ops** | Semana 4 — post-lanzamiento |

Los roles 1 y 2 pueden empezar en paralelo desde la semana 1.
