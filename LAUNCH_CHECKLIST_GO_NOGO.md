# Teddy Bear Shop — Launch Checklist + Go/No-Go + Rollback Plan

**Launch Target**: 28 Julio 2026, 09:00 AM (Chile Time)
**Go/No-Go Meeting**: 27 Julio 2026, 10:00 AM
**Rollback Window**: T+4 horas post-launch (hasta 13:00)

---

## Go/No-Go Decision Matrix

### HARD BLOCKERS (Cualquier NO = NO-GO automático)

| # | Criterio | Verificación | Owner | Estado |
|---|----------|--------------|-------|--------|
| 1 | **Dominio Live + SSL** | `https://teddybearshop.cl` 🔒 verde | CEO | ⏳ |
| 2 | **QA Signed Off** | FixCoder: "QA Passed - Ready for Launch" | QA Agent | ⏳ |
| 3 | **Security Signed Off** | Pentester: "Security Audit Passed" | Pentest Agent | ⏳ |
| 4 | **Proveedor Confirmado** | PO firmada + muestras aprobadas (audio + físico) | CEO | ⏳ |
| 5 | **Pricing Validado** | Márgenes ≥50% todos SKUs + precios web actualizados | CEO | ⏳ |
| 6 | **Payments Live** | Webpay Prod + MP Prod + Transferencia funcionando sandbox→prod | Founding Eng | ⏳ |
| 7 | **Emails Transaccionales** | 4 templates probados + deliverability > 95% | Marketing Agent | ⏳ |
| 8 | **Inventory Ready** | Stock físico en bodega + packaging + etiquetas | CEO/Ops | ⏳ |

### SOFT BLOCKERS (Mayoría NO = Delay 24-48h)

| # | Criterio | Target | Verificación |
|---|----------|--------|--------------|
| 9 | Marketing Content | 100% landing copy + 3 video creatives + 5 email sequences | Marketing Agent |
| 10 | Meta Pixel + GA4 | Eventos firing: PageView, AddToCart, Purchase | Founding Eng |
| 11 | Load Test | 100 concurrent users, 0 errors, p95 < 2s | QA Agent |
| 12 | Courier Accounts | Chilexpress/Starken API keys + cuentas empresariales activas | CEO |
| 13 | NPS Survey | Formulario + automatización post-entrega +3 días | Marketing Agent |
| 14 | Admin Panel | Órdenes: ver, filtrar, cambiar estado, imprimir etiqueta | Founding Eng |

---

## Launch Day Runbook (28 Jul)

### T-2h (07:00) — Final Prep
- [ ] Vercel: Promote latest deployment to Production
- [ ] Supabase: Confirm prod project healthy (Dashboard green)
- [ ] Resend: Test email to `hola@teddybearshop.cl` + `soporte@teddybearshop.cl`
- [ ] Payments: Test transaction Webpay (monto $100 CLP, void inmediato)
- [ ] Payments: Test transaction Mercado Pago (monto $100 CLP, refund)
- [ ] Courier: Generar etiqueta test Chilexpress → confirmar tracking API
- [ ] Inventory: Conteo físico stock vs sistema (3 modelos top × 20 c/u = 60)
- [ ] Packaging: 50 cajas básica + 30 premium + 10 térmica preparadas

### T-30min (08:30) — Go/No-Go Final
- [ ] Equipo en call (CEO + Founding Eng + Marketing + Ops)
- [ ] Revisar dashboard Vercel (últimos 10 min: 0 errors)
- [ ] Revisar Supabase logs (últimos 10 min: 0 critical errors)
- [ ] Confirmar Meta Ads campaigns: **PAUSED** (activar en T=0)
- [ ] Confirmar Google Shopping feed: **ACTIVE**
- [ ] **DECISIÓN**: 🟢 GO / 🔴 NO-GO / 🟡 DELAY 24h

### T=0 (09:00) — LAUNCH
- [ ] Activar Meta Ads campaigns (Budget: $50k CLP/día día 1)
- [ ] Enviar email launch a waitlist (Resend batch)
- [ ] Publicar 1er video TikTok/Reels (orgánico)
- [ ] Activar Google Shopping campaigns
- [ ] Post Instagram Stories + Feed (equipo + influencers micro)
- [ ] Monitoreo: Vercel Analytics + GA4 Realtime + Meta Events Manager

### T+1h (10:00) — Primer Checkpoint
- [ ] Orders: ¿≥ 1 orden real completada?
- [ ] Payments: ¿Webpay + MP sin errores?
- [ ] Audio: ¿Grabación → Upload → Supabase OK?
- [ ] Emails: ¿Confirmation emails delivered?
- [ ] Errors: ¿Vercel Functions error rate < 0.1%?

### T+4h (13:00) — Rollback Window Close
- [ ] Si **≥ 3 P0 bugs** O **conversion < 0.5%** O **payment failure > 10%** → ROLLBACK
- [ ] Rollback = Vercel promote previous stable deployment
- [ ] Comunicar a equipo + pausar ads + email a early buyers "technical issue, resolving"
- [ ] Si todo OK → Continuar scaling ads

### T+24h (29 Jul 09:00) — Day 1 Review
- [ ] Orders totales: Target ≥ 5
- [ ] Revenue: Target ≥ $150k CLP
- [ ] CAC: Target ≤ $15k CLP
- [ ] NPS early: Primeras 3 entregas (si aplica)
- [ ] Inventory: Reorden si < 10 unidades top seller

---

## Rollback Plan Detallado

### Trigger Conditions (Cualquiera = Rollback Inmediato)

| Condición | Umbral | Detección |
|-----------|--------|-----------|
| **Payment Failure Rate** | > 10% en 30 min | Webhook logs + MP/Webpay dashboard |
| **Audio Upload Failure** | > 5% en 30 min | Supabase Storage error logs |
| **Checkout 5xx Errors** | > 1% requests | Vercel Functions logs |
| **Conversion Rate** | < 0.5% (vs 2% baseline) | GA4 + Meta Pixel |
| **Critical Bug Report** | ≥ 3 usuarios reportan mismo issue | Soporte email + redes sociales |
| **SSL/Down** | Sitio inaccesible > 5 min | Uptime monitor (Better Stack) |

### Rollback Execution (< 5 min)

```bash
# 1. Vercel: Promote previous stable deployment
# Dashboard → Deployments → [Previous Stable] → "Promote to Production"

# 2. Pausar Ads (Meta + Google)
# Meta Ads Manager → Campaigns → Pause All
# Google Ads → Campaigns → Pause

# 3. Comunicar
# - Slack #launch: "🔴 ROLLBACK EXECUTED - Reason: [X]"
# - Email waitlist: "Problemas técnicos temporales, volvemos en minutos"
# - Social: Story "Estamos solucionando algo, volvemos pronto 🧸"

# 4. Investigar + Fix
# - Logs Vercel + Supabase
# - Hotfix branch → test local → deploy → promote
```

### Rollback Communication Templates

**Slack/Interno**:
```
🔴 ROLLBACK EJECUTADO - [HH:MM]
Reason: [Payment failures / Audio upload broken / Checkout 5xx / etc]
Action: Promovido deployment [sha/fecha] a Production
Ads: PAUSADOS (Meta + Google)
ETA Fix: [X min/horas]
Owner: [@founding-engineer / @ceo]
```

**Email Waitlist**:
```
Asunto: "Actualización técnica temporal - Teddy Bear Shop 🧸"

Hola [Nombre],

Lanzamos hoy y detectamos un problema técnico menor que estamos resolviendo.
La tienda estará de vuelta en [X] minutos.

Tu pedido/intentos están seguros. Si completaste compra, la procesamos apenas volvamos.

Disculpas por la molestia. El oso te espera 🐻

Equipo Teddy Bear Shop
```

---

## Post-Launch KPIs (Semana 1)

| Métrica | Target Día 1 | Target Día 7 | Owner |
|---------|--------------|--------------|-------|
| **Órdenes Totales** | ≥ 5 | ≥ 30 | CEO |
| **Revenue** | ≥ $150k CLP | ≥ $1M CLP | CEO |
| **Ticket Promedio** | ≥ $35k CLP | ≥ $40k CLP | CEO |
| **Conversión Landing→Compra** | ≥ 1.5% | ≥ 2.5% | Marketing |
| **CAC Blended** | ≤ $20k CLP | ≤ $15k CLP | Marketing |
| **Payment Success Rate** | ≥ 95% | ≥ 98% | Founding Eng |
| **Audio Upload Success** | ≥ 98% | ≥ 99.5% | Founding Eng |
| **Email Delivery Rate** | ≥ 95% | ≥ 98% | Marketing |
| **NPS (post-entrega +3d)** | N/A | ≥ 50 | CEO |
| **Tiempo Entrega Promedio** | ≤ 3 días RM | ≤ 2 días RM | Ops |

---

## Escalation Matrix

| Severidad | Ejemplo | Respuesta | Owner |
|-----------|---------|-----------|-------|
| **SEV-1 (Crítico)** | Sitio caído, pagos rotos, audio no sube | < 15 min acknowledge, < 1h fix | Founding Eng + CEO |
| **SEV-2 (Alto)** | Conversion drop, emails no llegan, courier API down | < 1h acknowledge, < 4h fix | Founding Eng / Marketing / Ops |
| **SEV-3 (Medio)** | Bug UI menor, typo, analytics event missing | Next deploy cycle | Founding Eng |
| **SEV-4 (Bajo)** | Mejora UX, feature request, docs | Sprint planning | Team |

---

## Launch Day Contacts (War Room)

| Rol | Nombre | Canal | Disponibilidad |
|-----|--------|-------|----------------|
| **Launch Commander** | CEO (Nicolás) | Slack + Celular | 07:00-22:00 |
| **Tech Lead** | Founding Engineer | Slack + Discord | 07:00-22:00 |
| **Marketing Lead** | Marketing Agent | Slack | 08:00-20:00 |
| **Ops/Logística** | CEO (interino) | Celular + WhatsApp | 09:00-18:00 |
| **Soporte Cliente** | CEO + Marketing | Email + Instagram DM | 09:00-20:00 |

---

**Documento Vivo**: Actualizar en cada checkpoint
**Próxima Revisión**: 27 Jul 10:00 (Go/No-Go Meeting)
**Owner**: CEO