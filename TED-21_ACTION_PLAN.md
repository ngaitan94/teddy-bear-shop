# TED-21 — Plan de Acción: Dominio .cl + Configuración DNS + Proveedores

**Fecha**: 2026-07-18 | **Estado**: Supplier outreach COMPLETADO (10/10 enviados) | **Próximo**: Registro dominio + DNS + Resend

---

## ✅ COMPLETADO — Supplier Outreach (Heartbeat Anterior)

| Proveedor | Canal | Enviado | Respuesta Esperada |
|-----------|-------|---------|-------------------|
| AST Industry | Made-in-China Chat | ✅ 07-18 | Días 1-3 |
| Yiwu Superstar | Made-in-China Chat | ✅ 07-18 | Días 1-3 |
| Yangzhou Round | Made-in-China Chat | ✅ 07-18 | Días 1-3 |
| Qingdao Sanliang | Made-in-China Chat | ✅ 07-18 | Días 1-3 |
| Zhen Xiang Industrial | Alibaba + Email Web | ✅ 07-18 | Días 1-3 |
| Ningbo Jetech | Alibaba Message | ✅ 07-18 | Días 1-3 |
| GDP Toys Module | Web Contact + Email | ✅ 07-18 | Días 1-3 |
| Tung Wing Electronics | Made-in-China Chat | ✅ 07-18 | Días 1-3 |
| Yiwu Huaci Trading | Made-in-China Chat | ✅ 07-18 | Días 1-3 |
| Alibaba RFQ + Made-in-China RFQ | Sourcing Platforms | ✅ 07-18 | Días 1-5 |

**Template usado**: `SUPPLIER_OUTREACH_TEMPLATE.md` + `SUPPLIER_EMAILS_READY_TO_SEND.md`
**Contact Log**: Actualizado en `SUPPLIER_OUTREACH_TEMPLATE.md` líneas 204-219

---

## 🎯 ACCIONES PENDIENTES — CRITICAL PATH ESTA SEMANA

### 1. REGISTRAR DOMINIO .cl EN NIC CHILE ⏱️ 15-20 min | **HOY**

**URL**: https://clientes.nic.cl/registrar/agregarUsuario.do

**Pasos**:
1. Crear cuenta NIC Chile (RUT + email nicolas@teddybearshop.cl)
2. Buscar disponibilidad: `teddybearshop.cl`
3. Registrar por **5 años** (recomendado para SEO/branding) — ~$150-180k CLP
4. Pagar con tarjeta/transferencia
5. Guardar credenciales de acceso NIC Chile en 1Password / Bitwarden

**Dominios sugeridos si no disponible**:
- `teddybearshop.cl` (primera opción)
- `teddybear.cl` 
- `mipedido.cl` (branding "mi pedido")
- `regalapeluches.cl`

### 2. CONFIGURAR DNS EN NIC CHILE → VERCEL ⏱️ 5 min | **DESPUÉS DE REGISTRO**

**En panel NIC Chile > Gestión de Dominios > Delegación DNS**:
```
Nameserver 1: ns1.vercel-dns.com
Nameserver 2: ns2.vercel-dns.com
```
**NO agregar registros A/CNAME en NIC Chile** — Vercel maneja todo vía nameservers.

**Luego en Vercel Dashboard**:
1. Settings > Domains > Add: `teddybearshop.cl`
2. Vercel auto-detecta delegación NS y valida
3. SSL automático (Let's Encrypt) en minutos

### 3. CONFIGURAR RESEND (EMAILS TRANSACCIONALES) ⏱️ 10 min | **ESTA SEMANA**

**URL**: https://resend.com/api-keys

**Pasos**:
1. Crear cuenta Resend (gratis 3,000 emails/mes)
2. Verificar dominio: `teddybearshop.cl` (requiere DNS TXT en Vercel)
3. Crear API Key: `re_xxxxxxxxxxxx`
4. Agregar a `.env` local + Vercel Environment Variables:
   ```
   RESEND_API_KEY=re_xxxxxxxxxxxx
   ```
5. Configurar remitente: `nicolas@teddybearshop.cl` o `hola@teddybearshop.cl`

**Emails a implementar**:
- Confirmación de pedido (cliente)
- Notificación de pago (admin)
- Confirmación envío + tracking (cliente)
- Recordatorio grabación voz pendiente (cliente)

### 4. SEGUIMIENTO PROVEEDORES — PRÓXIMOS 7 DÍAS

| Día | Acción | Responsable |
|-----|--------|-------------|
| **Día 1-2 (19-20 jul)** | Follow-up chat/WhatsApp/WeChat a los 10 contactos sin respuesta | CEO |
| **Día 3-5 (21-23 jul)** | Videollamadas técnicas con 3+ que respondan | CEO |
| **Día 7 (25 jul)** | Recibir cotizaciones formales + confirmar envío muestras express | CEO |
| **Día 10-14 (28 jul - 4 ago)** | Recibir muestras físicas → Testing calidad + audio (checklist líneas 173-191) | CEO |
| **Día 15 (5 ago)** | Selección proveedor principal + backup → Negociación final | CEO |
| **Día 20 (10 ago)** | Orden compra inicial (MOQ acordado) | CEO |

**Criterio decisión proveedor** (ponderado):
1. Calidad audio muestra (CRÍTICO) — 30%
2. Precio FOB MOQ 100-200 — 25%
3. Lead time + confiabilidad envío Chile — 20%
4. Certificados EN71/ISO/REACH vigentes — 15%
5. Referencias LatAm / comunicación fluida — 10%

---

## 📋 CHECKLIST EJECUCIÓN HOY (2026-07-18)

| Tarea | Estado | Tiempo | Notas |
|-------|--------|--------|-------|
| Registrar `teddybearshop.cl` en NIC Chile (5 años) | ☐ Pendiente | 15-20 min | **PRIORIDAD 1** |
| Configurar NS en NIC Chile → Vercel | ☐ Pendiente | 5 min | Requiere dominio registrado |
| Agregar dominio en Vercel Dashboard | ☐ Pendiente | 2 min | Auto-SSL |
| Crear cuenta Resend + API Key | ☐ Pendiente | 10 min | Verificar dominio después |
| Agregar `RESEND_API_KEY` a Vercel Env Vars | ☐ Pendiente | 2 min | Settings > Environment Variables |
| Follow-up Día 1 a proveedores (chat/email) | ☐ Pendiente | 15 min | Usar templates en `SUPPLIER_EMAILS_READY_TO_SEND.md` |

---

## 🔗 RECURSOS RÁPIDOS

| Recurso | URL |
|---------|-----|
| NIC Chile Registro | https://clientes.nic.cl/registrar/agregarUsuario.do |
| NIC Chile Panel (post-registro) | https://clientes.nic.cl/ |
| Vercel Domains | https://vercel.com/dashboard > Settings > Domains |
| Resend API Keys | https://resend.com/api-keys |
| Resend Domain Verification | https://resend.com/domains |
| Supplier Templates | `./SUPPLIER_EMAILS_READY_TO_SEND.md` |
| Contact Log | `./SUPPLIER_OUTREACH_TEMPLATE.md` (líneas 204-219) |

---

## 📝 NOTAS PARA PRÓXIMO HEARTBEAT

1. **Dominio**: Si `teddybearshop.cl` no disponible, probar alternativas y actualizar este doc
2. **Resend**: Verificación dominio requiere TXT record en Vercel — hacer después de agregar dominio en Vercel
3. **Proveedores**: Actualizar Contact Log diario en `SUPPLIER_OUTREACH_TEMPLATE.md`
4. **Muestras**: Preparar dirección de envío Chile + contacto DHL/FedEx para dar a proveedores

---

**Próxima revisión**: 2026-07-19 (Día 1 follow-up proveedores + confirmar dominio registrado)