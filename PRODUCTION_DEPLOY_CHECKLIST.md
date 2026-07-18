# Teddy Bear Shop — Production Deploy Checklist

**Target**: Deploy a `https://teddybearshop.cl` con Vercel + Supabase Prod + Resend
**Pre-requisito**: Dominio `teddybearshop.cl` registrado y NS propagados

---

## Pre-Deploy Checklist

### Dominio & DNS
- [ ] `teddybearshop.cl` registrado en NIC Chile (5 años)
- [ ] NS cambiados a Vercel: `ns1.vercel-dns.com`, `ns2.vercel-dns.com`
- [ ] DNS propagado (`dig teddybearshop.cl NS` → Vercel NS)
- [ ] `www.teddybearshop.cl` CNAME → `cname.vercel-dns.com`
- [ ] SSL certificado activo (Let's Encrypt auto Vercel)

### Vercel Production
- [ ] Project Settings → Domains → `teddybearshop.cl` + `www.teddybearshop.cl` agregados
- [ ] Environment Variables configuradas (ver sección abajo)
- [ ] Build Command: `npm run build` ✓
- [ ] Output Directory: `dist` ✓
- [ ] Framework Preset: Astro ✓
- [ ] Deploy Hook configurado para auto-deploy en push a `main`

### Supabase Production
- [ ] Proyecto Supabase Prod creado (separado de dev)
- [ ] Migraciones aplicadas (schema idéntico a dev)
- [ ] RLS Policies habilitadas en todas las tablas
- [ ] Storage Buckets: `audio-files` (private), `product-images` (public)
- [ ] Auth providers: Email + Magic Link configurados
- [ ] SMTP custom: Resend API key configurada
- [ ] Edge Functions deployadas (si aplica)

### Resend (Emails Transaccionales)
- [ ] Dominio `teddybearshop.cl` verificado en Resend
- [ ] DKIM: 2 CNAME records en NIC Chile
- [ ] SPF: `v=spf1 include:_spf.resend.com ~all` TXT @
- [ ] DMARC: `v=DMARC1; p=quarantine; rua=mailto:dmarc@teddybearshop.cl` TXT _dmarc
- [ ] Templates creados: `order-confirmation`, `shipping-notification`, `delivery-confirmation`, `nps-survey`
- [ ] Test email enviado a `hola@teddybearshop.cl`

---

## Environment Variables (Vercel Production)

```bash
# Site
VITE_SITE_URL=https://teddybearshop.cl
NEXT_PUBLIC_SITE_URL=https://teddybearshop.cl

# Supabase
SUPABASE_URL=https://[prod-project].supabase.co
SUPABASE_ANON_KEY=[prod-anon-key]
SUPABASE_SERVICE_ROLE_KEY=[prod-service-role-key]

# Resend
RESEND_API_KEY=re_[prod-key]
EMAIL_FROM=hola@teddybearshop.cl
EMAIL_REPLY_TO=soporte@teddybearshop.cl

# Webpay Plus (Transbank)
WEBPAY_COMMERCE_CODE=[prod-commerce-code]
WEBPAY_API_KEY=[prod-api-key]
WEBPAY_ENV=production

# Mercado Pago
MERCADOPAGO_ACCESS_TOKEN=[prod-access-token]
MERCADOPAGO_PUBLIC_KEY=[prod-public-key]

# Analytics / Tracking
META_PIXEL_ID=[pixel-id]
GOOGLE_ANALYTICS_ID=G-[ga4-id]

# Feature Flags
ENABLE_WEBPAY=true
ENABLE_MERCADOPAGO=true
ENABLE_TRANSFERENCIA=true
```

---

## Deploy Steps (Ejecutar en Orden)

### 1. Vercel Deploy
```bash
# Desde local (main branch)
git push origin main
# Vercel auto-deploya via GitHub integration
# Verificar en Vercel Dashboard → Deployments
```

### 2. Verificar Build
- [ ] Build logs sin errores
- [ ] Preview deployment funcional
- [ ] Production deployment promoted

### 3. Smoke Tests Post-Deploy
| Test | URL Esperada | Criterio Pass |
|------|--------------|---------------|
| Home | https://teddybearshop.cl | 200 OK, hero visible |
| Personalizar | https://teddybearshop.cl/personalizar | 200 OK, VoiceRecorder carga |
| Producto | https://teddybearshop.cl/producto/1 | 200 OK, variants selector |
| Carrito | https://teddybearshop.cl/carrito | 200 OK, drawer + page |
| Checkout | https://teddybearshop.cl/checkout | 200 OK, 3 métodos pago |
| Confirmación | https://teddybearshop.cl/pago/confirmacion | 200 OK (con order_id test) |
| Pedido | https://teddybearshop.cl/pedido/TB-TEST | 200 OK / 404 handled |
| API Orders | https://teddybearshop.cl/api/orders | 200 OK / 401 auth |

### 4. Integraciones Críticas
- [ ] **Webhook Webpay**: URL configurada en Transbank Portal → `https://teddybearshop.cl/api/webpay/webhook`
- [ ] **Webhook Mercado Pago**: URL en MP Dashboard → `https://teddybearshop.cl/api/mercadopago/webhook`
- [ ] **Supabase Auth**: Redirect URLs → `https://teddybearshop.cl/auth/callback`
- [ ] **Resend Webhook**: `https://teddybearshop.cl/api/resend/webhook` (opcional)

### 5. Analytics & Tracking
- [ ] Meta Pixel instalado (verificar en Facebook Events Manager)
- [ ] GA4 configurado (verificar Realtime report)
- [ ] Search Console: propiedad `https://teddybearshop.cl` verificada

---

## Rollback Plan

### Trigger Conditions
- Cualquier P0 bug en producción (pagos rotos, audio no sube, checkout 500)
- Error rate > 1% en 5 min
- Checkout conversion drop > 50% vs baseline

### Rollback Steps
1. **Vercel**: Dashboard → Deployments → "Promote to Production" en deployment anterior estable
2. **Supabase**: Si migración rota → `supabase db reset --linked` + re-aplicar migraciones previas
3. **DNS**: Si SSL roto → temporales NS a `ns1.vercel-dns.com` (ya están)
4. **Comunicación**: Slack/Email equipo + status page si aplica

### Rollback Time Target
- **Vercel**: < 2 min
- **Supabase**: < 10 min (si solo config)
- **Total**: < 15 min

---

## Go/No-Go Criteria (Pre-Launch)

| Criterio | Threshold | Verificación |
|----------|-----------|--------------|
| **QA Pass** | FixCoder firma "QA Passed" | Issue #17 closed |
| **Security Pass** | Pentester firma "Security Audit Passed" | Issue #9 closed |
| **Marketing Ready** | Landing copy + assets + emails aprobados | Issue #15 closed |
| **Supplier Ready** | Proveedor principal + backup confirmados + muestras OK | Issue #18 FASE 1 done |
| **Pricing Validado** | Márgenes ≥50% en todos SKUs | `COSTOS_MARGENES_PRECIOS.md` |
| **Domain Live** | `https://teddybearshop.cl` 🔒 verde | Manual check |
| **Smoke Tests** | 7/7 páginas 200 OK + 3 webhooks responden | Automated + manual |
| **Load Test** | 100 concurrent users / 0 errors (k6) | k6 script run |

---

## Post-Launch Monitoring (Primeras 48h)

| Métrica | Tool | Alerta |
|---------|------|--------|
| Uptime | Vercel Analytics / Better Stack | < 99.9% |
| Error Rate | Vercel Functions Logs + Supabase Logs | > 1% |
| Checkout Conversion | GA4 + Meta Pixel | Drop > 30% vs baseline |
| Payment Success Rate | Webpay/MP dashboards | < 95% |
| Audio Upload Success | Supabase Storage logs | < 98% |
| Email Delivery | Resend Dashboard | Bounce > 5% |

---

## Contactos Emergencia

| Servicio | Contacto | SLA |
|----------|----------|-----|
| Vercel | Support ticket + Twitter @vercel | 1h |
| Supabase | Dashboard support + Discord | 2h |
| Transbank Webpay | Soporte técnico +56 2 2390 9000 | 4h |
| Mercado Pago | Developer support | 4h |
| Resend | support@resend.com | 2h |
| NIC Chile | +56 2 2940 7700 | 24h |

---

**Responsable Deploy**: Founding Engineer Agent + CEO approval
**Go/No-Go Meeting**: Día 27 Jul 10:00 AM (pre-launch)
**Launch Target**: Día 28 Jul 09:00 AM