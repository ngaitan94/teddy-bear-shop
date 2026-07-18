# Teddy Bear Shop — Action Plan TED-21 (Dominio .cl + Muestra Proveedor)

> **Fecha**: 2026-07-18 | **Owner**: CEO (Nicolás Gaitán) | **Deadline Crítico**: 2026-07-25 para muestras físicas

---

## 🎯 RESUMEN EJECUTIVO

| Item | Estado | Acción Requerida | Deadline |
|------|--------|------------------|----------|
| **Dominio teddybearshop.cl** | ✅ DISPONIBLE (WHOIS verificado) | **REGISTRO MANUAL NIC Chile** (15-20 min) | **HOY 2026-07-18** |
| **Proveedores contactados** | 10/10 enviados | Follow-up + videollamadas | **2026-07-19 a 2026-07-22** |
| **Muestras físicas** | ⏳ Pendiente | Gestionar envío express DHL/FedEx | **ANTES 2026-07-25** |
| **Decisión proveedor** | ⏳ Pendiente | Testing + negociación final | **2026-07-27** |

---

## 1️⃣ DOMINIO .CL — ACCIÓN MANUAL REQUERIDA HOY

### Pasos Exactos (15-20 minutos)

```bash
# 1. Crear cuenta NIC Chile
# URL: https://clientes.nic.cl/registrar/agregarUsuario.do
# Datos: RUT empresa/personal + email válido + teléfono
# Verificar email (link llega a bandeja entrada/spam)

# 2. Inscribir Dominio
# Login → "Inscribir Dominio"
# Dominio: teddybearshop.cl
# Período: **5 AÑOS** (recomendado: SEO, branding, evita renovaciones anuales)
# Costo estimado: $150.000 - $180.000 CLP (~$30-36k/año)
# Pago: Webpay / Transferencia / Servipag

# 3. Configurar DNS en Vercel (Post-propagación 1-24h)
# Vercel Dashboard → Project → Settings → Domains → Add
# → teddybearshop.cl
# → www.teddybearshop.cl
# Vercel asigna nameservers:
# - ns1.vercel-dns.com
# - ns2.vercel-dns.com

# 4. Cambiar NS en NIC Chile
# NIC Chile → "Mis Dominios" → teddybearshop.cl → "Modificar"
# Servidores de Nombres → "Usar servidores de nombres personalizados"
# Ingresar: ns1.vercel-dns.com y ns2.vercel-dns.com
# Guardar → Propagación DNS: 1-24 horas

# 5. Verificar SSL
# https://teddybearshop.cl → 🔒 Candado verde
# https://www.teddybearshop.cl → Redirect a apex

# 6. Actualizar Variables Entorno Vercel
VITE_SITE_URL=https://teddybearshop.cl
NEXT_PUBLIC_SITE_URL=https://teddybearshop.cl
SUPABASE_URL=https://punmkzujvuhtospkywoq.supabase.co
SUPABASE_ANON_KEY=[ya configurada]
RESEND_API_KEY=[pendiente]
WEBPAY_COMMERCE_CODE=597055555532
WEBPAY_API_KEY=[producción]

# 7. Configurar Resend (Emails Transaccionales)
# Resend Dashboard → Domains → Add teddybearshop.cl
# DKIM: Copiar 2 registros CNAME → NIC Chile → Zona DNS → Agregar
# SPF: v=spf1 include:_spf.resend.com ~all → TXT @
# DMARC: v=DMARC1; p=quarantine; rua=mailto:dmarc@teddybearshop.cl → TXT _dmarc
```

### Checklist Ejecución Dominio
- [ ] Cuenta NIC Chile creada
- [ ] Dominio `teddybearshop.cl` inscrito (5 años)
- [ ] Pago confirmado
- [ ] NS cambiados a Vercel en NIC Chile
- [ ] DNS propagado (verificar `dig teddybearshop.cl NS`)
- [ ] SSL activo en Vercel
- [ ] Variables entorno actualizadas en Vercel
- [ ] Resend configurado + DKIM/SPF/DMARC en NIC Chile
- [ ] Test email transaccional enviado

---

## 2️⃣ PROVEEDORES — ENVÍO COMPLETADO HOY + FOLLOW-UP

### Proveedores YA Contactados (2026-07-18 - TODOS 10 ENVIADOS)
| # | Proveedor | Canal | Estado |
|---|-----------|-------|--------|
| 1 | Dongguan AST Industry | Made-in-China chat | ✅ Enviado |
| 2 | Yiwu Superstar Creation | Made-in-China chat | ✅ Enviado |
| 3 | Yangzhou Round Toy | Made-in-China chat | ✅ Enviado |
| 4 | Qingdao Sanliang Yipin | Made-in-China chat | ✅ Enviado |
| 5 | Zhen Xiang Industrial | Alibaba message + Web form | ✅ Enviado |
| 6 | Ningbo Yinzhou Jetech | Alibaba message | ✅ Enviado |
| 7 | GDP Toys Module | Web contact form + Email | ✅ Enviado |
| 8 | Tung Wing Electronics | Made-in-China chat | ✅ Enviado |
| 9 | Yiwu Huaci Trading | Made-in-China chat | ✅ Enviado |
| 10 | Alibaba Sourcing Request (RFQ) | Alibaba RFQ Platform | ✅ Enviado |

### Acciones PRÓXIMOS DÍAS (en orden)
1. [ ] Follow-up chat/WhatsApp/WeChat a proveedores sin respuesta (Jul 19-20)
2. [ ] Responder proveedores que contestaron + agendar videollamadas (Jul 20-21)
3. [ ] Videollamadas técnicas con 3+ proveedores (Jul 21-22)
4. [ ] Recibir cotizaciones formales + confirmar envío muestras express (Jul 22-23)
5. [ ] Verificar tracking numbers + preparar kit testing (Jul 23-24)

---

## 3️⃣ GESTIÓN MUESTRAS FÍSICAS — CRITICAL PATH

### Lo que PEDIR a cada proveedor que responda
| Item | Especificación |
|------|----------------|
| **Cantidad** | 3-5 unidades (modelos surtidos S/M/L) |
| **Pago** | "Dispuestos a pagar muestra + envío express DHL/FedEx" |
| **Deadline** | **Recibir ANTES del 25 julio 2026** |
| **Tracking** | Exigir número de tracking al enviar |
| **Testing** | Ver checklist en `SUPPLIER_OUTREACH_TEMPLATE.md` (Audio CRÍTICO + Físico + Packaging) |

### Presupuesto Muestras (Estimado)
| Concepto | Costo Unitario | 5 Proveedores | Total |
|----------|----------------|---------------|-------|
| Muestra (3-5 unds) | ~$15-25 USD c/u | 5 × $20 = $100 USD | ~$95.000 CLP |
| Envío Express DHL/FedEx | ~$60-100 USD | 5 × $80 = $400 USD | ~$380.000 CLP |
| **Total Estimado** | | | **~$475.000 CLP** |

---

## 4️⃣ TIMELINE SEMANAL (Critical Path)

```
SEMANA 1 (2026-07-18 a 2026-07-25)
├── HOY (Jul 18)     │ Dominio .cl ✅ | Emails 7 proveedores restantes ✅ | Sourcing Request
├── Jul 19-20        │ Follow-up chat/WhatsApp/WeChat | Videollamadas técnicas (3+)
├── Jul 21-22        │ Cotizaciones formales recibidas | Confirmar envío muestras express
├── Jul 23-24        │ Tracking números recibidos | Preparar testing kit
└── Jul 25 (VIERNES) │ **MUESTRAS FÍSICAS RECIBIDAS** → Testing intensivo fin de semana

SEMANA 2 (2026-07-27 a 2026-08-02)
├── Jul 27 (LUNES)   │ Selección proveedor principal + backup | Negociación final
├── Jul 28-29        │ Orden de compra inicial (MOQ acordado) | 50% anticipo
├── Jul 30-31        │ Confirmación producción | Timeline envío Chile
└── AGOSTO           │ Producción 3-4 semanas + envío marítimo/aéreo

SEMANA 3-4 (AGOSTO)
├── Ago 15           │ Stock físico en bodega Chile | Packaging + etiquetas
├── Ago 20           │ QA final | Configuración web precios finales
└── Ago 25           │ **GO/NO-GO LANZAMIENTO SEPTIEMBRE**
```

---

## 5️⃣ CONTACTOS CLAVE Y RECURSOS

### NIC Chile
- **Web**: https://www.nic.cl/ | **Clientes**: https://clientes.nic.cl/
- **Tel**: +56 2 2940 7700 (Lun-Jue 8:30-17:45, Vie 8:30-14:50)
- **Email**: admincl@nic.cl / techcl@nic.cl
- **WHOIS**: https://www.nic.cl/registry/Whois.do

### Vercel (DNS + SSL)
- Dashboard: https://vercel.com/dashboard
- Docs: https://vercel.com/docs/domains

### Resend (Emails)
- Dashboard: https://resend.com/domains
- DKIM/SPF/DMARC docs: https://resend.com/docs/domains

### Proveedores Prioritarios (Links Directos)
1. **AST Industry**: https://es.made-in-china.com/co_nbastsound/
2. **Yiwu Superstar**: https://es.made-in-china.com/co_yiwusuperstar/
3. **Zhen Xiang**: https://www.zxelectronic.com/ | Alibaba: https://www.alibaba.com/product-detail/Custom-Plush-Record-Your-Voice-Plush_1600705354219.html
4. **Jetech**: https://www.alibaba.com/product-detail/Wholesale-Bulk-Small-ABS-Plastic-Voice_1601070632434.html
5. **GDP Toys**: https://www.gdphk.com/pogrammable-recordable-sound-module-voice-recorder-for-plush-toy.html
6. **Tung Wing**: https://tungwing-gift.en.made-in-china.com/
7. **Yiwu Huaci**: https://0b530e219d8bc66f.en.made-in-china.com/product/CJZrgOiHZakI/

---

## 6️⃣ CHECKLIST DIARIO CEO (Next 7 Días)

### 2026-07-18 (HOY - Viernes)
- [ ] Registrar dominio `teddybearshop.cl` en NIC Chile (5 años) — **ACCION MANUAL REQUERIDA**
- [x] Enviar 7 emails/chat a proveedores restantes
- [x] Postear Sourcing Request en Made-in-China + Alibaba
- [x] Actualizar `SUPPLIER_OUTREACH_TEMPLATE.md` Contact Log

### 2026-07-19 (Sábado)
- [ ] Follow-up a proveedores sin respuesta (chat/WhatsApp/WeChat)
- [ ] Verificar propagación DNS dominio
- [ ] Configurar Resend DKIM/SPF/DMARC en NIC Chile

### 2026-07-20 (Domingo)
- [ ] Responder proveedores que contestaron
- [ ] Agendar videollamadas Jul 21-22 (3+ proveedores)

### 2026-07-21 (Lunes)
- [ ] Videollamada técnica Proveedor 1
- [ ] Videollamada técnica Proveedor 2
- [ ] Videollamada técnica Proveedor 3

### 2026-07-22 (Martes)
- [ ] Recibir cotizaciones formales
- [ ] Confirmar envío muestras express (exigir tracking)
- [ ] Preparar kit testing (grabadora, multímetro, báscula, regla)

### 2026-07-23 (Miércoles)
- [ ] Verificar tracking números
- [ ] Coordinar recepción muestras (dirección Chile)

### 2026-07-24 (Jueves)
- [ ] Confirmar llegada muestras (o follow-up courier)
- [ ] Preparar matriz evaluación

### 2026-07-25 (Viernes - DEADLINE DURO)
- [ ] **RECIBIR MUESTRAS FÍSICAS**
- [ ] Testing Audio CRÍTICO (10 grabaciones × 5 muestras)
- [ ] Testing Físico (costuras, ojos/nariz 90N, materiales)
- [ ] Testing Packaging (caja, inserto QR, unboxing)
- [ ] Llenar scorecard evaluación por proveedor

### 2026-07-27 (Lunes)
- [ ] Selección proveedor principal + backup
- [ ] Negociación final precios/terminos
- [ ] Orden de compra inicial

---

## 7️⃣ ESCALACIÓN Y BLOQUEOS

| Bloqueo | Dueño | Acción Desbloqueo |
|---------|-------|-------------------|
| NIC Chile requiere RUT/pago manual | CEO | **HACER HOY** - 15 min |
| Proveedores no responden email | CEO | Seguimiento chat/WhatsApp/WeChat + Sourcing Request |
| Muestras no llegan Jul 25 | CEO | Escalar a DHL/FedEx tracking | Proveedor backup ya contactado |
| Ningún proveedor cumple specs audio | CEO | Ampliar búsqueda Alibaba "voice box for stuffed animals" MOQ 100 |

---

## 8️⃣ DOCUMENTOS DE REFERENCIA

| Documento | Ubicación | Uso |
|-----------|-----------|-----|
| Guía Registro Dominio .CL | `DOMAIN_REGISTRATION_CLA.md` | Paso a paso NIC Chile |
| Template Outreach Proveedores | `SUPPLIER_OUTREACH_TEMPLATE.md` | Email template + contact log + testing checklist |
| Costos/Márgenes/Precios | `COSTOS_MARGENES_PRECIOS.md` | Pricing FOB, landed cost, precios finales |
| Launch Checklist | `LAUNCH_CHECKLIST_GO_NOGO.md` | Go/No-Go criteria, rollback plan |
| Roadmap 30 días | `ROADMAP_30D.md` | Plan general lanzamiento septiembre |

---

**OWNER**: CEO (Nicolás Gaitán)  
**PRÓXIMO CHECKPOINT**: 2026-07-19 09:00 — Confirmar registro dominio + primeras respuestas proveedores  
**ESCALACIÓN**: Si dominio no registrado hoy → **BLOQUEA TED-19, TED-11, TED-23** (ver `DOMAIN_REGISTRATION_CLA.md` línea 82-86)

> **MENSAJE CLAVE**: Cada día de retraso en dominio o proveedores = 1 día menos para lanzar septiembre. La ruta crítica son las 3-4 semanas lead time producción. **Prioridad absoluta esta semana.**