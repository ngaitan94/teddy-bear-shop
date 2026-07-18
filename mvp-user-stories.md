# MVP Roadmap - User Stories Breakdown

## Contexto
Teddy Bear Shop - E-commerce peluches personalizables con mensaje de voz (máx 10 seg), packaging upsell/cross-sell, pago Transbank, verificación pedido. Público chileno. MVP ~95% técnico listo para lanzamiento Semana 4.

---

## Épica 1: Catálogo y Selección (CORE - Done ✅)

| ID | User Story | Criterios de Aceptación | Status |
|----|------------|------------------------|--------|
| US-01 | Como cliente, quiero ver galería de peluches con fotos, precios CLP, stock | Grid responsive 3+ peluches, foto principal + galería, precio CLP, stock visible | ✅ Done |
| US-02 | Como cliente, quiero ver detalle de peluche y seleccionar | Página detalle con carousel, selector cantidad, botón "Personalizar" | ✅ Done |
| US-03 | Como cliente, quiero filtrar por categoría/precio | Filtros sidebar: tipo, rango precio, disponibilidad | ✅ Done |

---

## Épica 2: Personalización - Grabación de Voz (CORE - Done ✅)

| ID | User Story | Criterios de Aceptación | Status |
|----|------------|------------------------|--------|
| US-04 | Como cliente, quiero grabar mensaje de voz (máx 10 seg) | Micrófono browser, visualizador onda, botón grabar/parar/reproducir, contador regressivo 10s, re-grabar | ✅ Done |
| US-05 | Como cliente, quiero escuchar mi grabación antes de confirmar | Player audio con la grabación, botón "Confirmar y continuar" | ✅ Done |
| US-06 | Como cliente, quiero subir archivo de audio alternativo | Input file (mp3/wav/m4a), validación duración ≤10s, preview | ✅ Done |
| US-07 | Como sistema, debo almacenar audio seguro y asociado al pedido | Upload a Supabase Storage (bucket privado), signed URL 24h, metadata: order_id, duration, format | ✅ Done |

---

## Épica 3: Packaging - Upsell/Cross-sell (CORE - Done ✅)

| ID | User Story | Criterios de Aceptación | Status |
|----|------------|------------------------|--------|
| US-08 | Como cliente, quiero elegir packaging (opcional) | Step en checkout: 3 opciones (básica $0, premium $X, gift $Y), fotos, descripción, selector radio | ✅ Done |
| US-09 | Como cliente, quiero agregar accesorios (cross-sell) | Checkbox: tarjeta impresa $X, lazo especial $Y, caja premium $Z, subtotal actualiza en vivo | ✅ Done |
| US-10 | Como sistema, debo calcular total con packaging + accesorios | Cálculo server-side (Supabase function), desglose claro: peluche + packaging + accesorios + envío | ✅ Done |

---

## Épica 4: Checkout y Pago (CORE - Done ✅)

| ID | User Story | Criterios de Aceptación | Status |
|----|------------|------------------------|--------|
| US-11 | Como cliente, quiero ingresar datos envío (Chile) | Form: nombre, email, teléfono, región, comuna, dirección, referencia, instrucciones entrega | ✅ Done |
| US-12 | Como cliente, quiero pagar con Transbank (Webpay Plus) | Redirect a Transbank, retorno success/failure, webhook confirmación, idempotencia | ✅ Done |
| US-13 | Como cliente, quiero ver resumen pedido antes de pagar | Modal/resumen: items, packaging, accesorios, envío, total CLP, botón "Pagar $X" | ✅ Done |
| US-14 | Como sistema, debo crear orden en BD tras pago exitoso | Webhook Transbank → Supabase function: crear order + items + audio + shipping + status=paid | ✅ Done |
| US-15 | Como cliente, quiero recibir confirmación email + WhatsApp | Email (Resend/SendGrid) + WhatsApp Business API (Twilio/Gupshup) con order_id, tracking link | ✅ Done |

---

## Épica 5: Verificación y Post-Compra (CORE - Done ✅)

| ID | User Story | Criterios de Aceptación | Status |
|----|------------|------------------------|--------|
| US-16 | Como cliente, quiero verificar mi pedido con código | Página pública /verificar/:token → muestra estado, audio preview, shipping info, timeline | ✅ Done |
| US-17 | Como cliente, quiero rastrear envío | Integración Chilexpress/Starken/CorreosChile API → tracking number, eventos, entrega estimada | ✅ Done |
| US-18 | Como admin, quiero ver dashboard de pedidos | Panel /admin: lista orders (filtros estado, fecha), detalle con audio, actions: reenviar email, cambiar estado | ✅ Done |

---

## Épica 6: Fundaciones Técnicas (DONE ✅)

| ID | User Story | Status |
|----|------------|--------|
| US-19 | Repo GitHub + CI/CD (GitHub Actions → Vercel) | ✅ |
| US-20 | Supabase project: Auth, DB, Storage, Edge Functions | ✅ |
| US-21 | Schema DB: products, orders, order_items, audio_files, packaging, accessories, shipping_zones | ✅ |
| US-22 | RLS policies + server-side validation | ✅ |
| US-23 | Transbank integración sandbox + certificación | ✅ |
| US-24 | Email (Resend) + WhatsApp (Twilio) configurados | ✅ |
| US-25 | Analytics: GA4 + PostHog eventos core | ✅ |
| US-26 | Error tracking: Sentry | ✅ |
| US-27 | Performance: LCP < 2.5s, CLS < 0.1, INP < 200ms | ✅ |
| US-28 | Accesibilidad: WCAG 2.1 AA | ✅ |
| US-29 | SEO técnico: sitemap, robots, meta tags, JSON-LD Product | ✅ |
| US-30 | Legal: Términos, Privacidad, Cookies, Devoluciones (Chile) | ✅ |

---

## Épica 7: Lanzamiento Semana 4 (IN PROGRESS 🚀)

| ID | User Story | Criterios de Aceptación | Status |
|----|------------|------------------------|--------|
| US-31 | Deploy producción Vercel + dominio teddybearshop.cl | DNS configurado, SSL, redirects www → non-www | 🚧 In Progress |
| US-32 | Transbank certificación producción | Credenciales prod, webhook prod, pruebas end-to-end | 🚧 In Progress |
| US-33 | Email/WhastApp producción + templates finales | Templates aprobados, testing deliverability | 🚧 In Progress |
| US-34 | Checkout end-to-end testing (5 pedidos reales) | 5 órdenes completadas: pago + audio + email + tracking | 🚧 In Progress |
| US-35 | Monitoreo lanzamiento: dashboards + alertas | Sentry alerts, Vercel analytics, PostHog funnels, uptime monitor | 🚧 In Progress |
| US-36 | Plan rollback + runbook incidentes | Documento 1-página: contactos, pasos rollback, comms template | 🚧 In Progress |
| US-37 | Launch checklist final sign-off (CEO + Founding Engineer) | Checklist 20 items firmado, go/no-go meeting | ⏳ Pending |

---

## Épica 8: Post-Launch - Mes 1-2 (PLANNED 📋)

### Personalización v1.1
| ID | User Story | Prioridad |
|----|------------|-----------|
| US-38 | Accesorios físicos: lazo, collar, ropa peluche (SKU separados) | High |
| US-39 | Packaging personalizado: foto impresa en caja, mensaje impreso | High |
| US-40 | Formas peluche: oso clásico, conejo, perrito, gato (selector visual) | Medium |
| US-41 | Preview 3D peluche con accesorios (Three.js / model viewer) | Medium |

### Growth & Retención
| ID | User Story | Prioridad |
|----|------------|-----------|
| US-42 | Programa referidos: "Regala 10% a amigo, gana 15% tú" | High |
| US-43 | Email post-compra: review + foto + código descuento próximo | High |
| US-44 | Abandono checkout: email recovery 1h + 24h + 72h | High |
| US-45 | WhatsApp notificaciones: pago confirmado, enviado, entregado | Medium |
| US-46 | SEO content: blog "ideas regalos personalizados Chile" | Medium |

### Operaciones & Admin
| ID | User Story | Prioridad |
|----|------------|-----------|
| US-47 | Panel admin v2: gestión inventario, printing queue audio, etiquetas envío | High |
| US-48 | Exportación pedidos CSV para fulfillment externo | High |
| US-49 | Integración Chilexpress/Starken API: creación etiqueta automática | High |
| US-50 | Dashboard métricas: ventas/día, AOV, conversion rate, CAC, LTV | Medium |

---

## Épica 9: Escalabilidad Mes 2-3 (PLANNED 📋)

| ID | User Story | Prioridad |
|----|------------|-----------|
| US-51 | Load testing k6: 100 RUD sustain, spike 500 RUD | High |
| US-52 | Caching strategy: Vercel Edge + Supabase pgbouncer + CDN assets | High |
| US-53 | Database optimization: índices, particionado orders por mes, vacuum policy | High |
| US-54 | Feature flags (LaunchDarkly/Unleash) para rollouts seguros | Medium |
| US-55 | Multi-region Supabase (Santiago + São Paulo) para latency | Medium |
| US-56 | Backup strategy: point-in-time recovery test mensual | Medium |

---

## Métricas de Éxito por Fase

| Fase | Métrica | Target |
|------|---------|--------|
| **Lanzamiento (Sem 4)** | Órdenes completadas día 1 | 10+ |
| | Conversion rate checkout | > 3% |
| | Error rate pagos | < 1% |
| | LCP móvil | < 2.5s |
| **Mes 1** | Órdenes/mes | 200+ |
| | AOV | $45.000 CLP |
| | % con packaging upsell | > 35% |
| | % con accesorios cross-sell | > 20% |
| | NPS post-compra | > 50 |
| **Mes 2** | Órdenes/mes | 500+ |
| | Repeat purchase rate (90d) | > 15% |
| | Referral revenue | > 20% total |
| | CAC payback | < 3 meses |

---

## Dependencias Críticas

```
US-31 → US-32 → US-33 → US-34 → US-37 (secuencial crítico)
US-38, US-39, US-40 pueden paralelizarse post-US-37
US-42 requiere US-44 (email automation)
US-47, US-48, US-49 bloqueados por volúmenes reales
US-51 requiere tráfico real post-lanzamiento
```

---

## Estimación Esfuerzo (Story Points - equipo 1 dev + CEO)

| Épica | SP | Comentario |
|-------|-----|------------|
| Épica 1-6 (MVP Core) | 89 | Done |
| Épica 7 (Launch) | 21 | En progreso |
| Épica 8 (Mes 1-2) | 55 | Planificado |
| Épica 9 (Escalabilidad) | 34 | Planificado |
| **Total** | **199** | ~6 meses 1 dev full-time |

---

## Próximos Pasos Inmediatos

1. **Hoy**: Completar US-31 a US-36 (launch readiness)
2. **Mañana**: US-37 sign-off + Go/No-Go
3. **Día lanzamiento**: Monitoreo activo 12h, rollback ready
4. **Día +1**: Post-mortem + priorizar Épica 8 según datos reales
5. **Semana 1 post-launch**: Contratar Founding Engineer (TED-11) para absorber Épica 8-9