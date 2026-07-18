# Teddy Bear Shop — Guía Registro Dominio .CL (NIC Chile)

## Estado: ACCIÓN REQUERIDA MANUAL

**Dominio**: `teddybearshop.cl` — **DISPONIBLE** (verificado WHOIS NIC Chile 2026-07-18)

---

## Pasos Exactos (15-20 min)

### 1. Crear Cuenta NIC Chile
- URL: https://clientes.nic.cl/registrar/agregarUsuario.do
- Datos: RUT empresa/personal + email válido + teléfono
- Verificar email (link llega a bandeja entrada/spam)

### 2. Inscribir Dominio
- Login → "Inscribir Dominio"
- Dominio: `teddybearshop.cl`
- Período: **5 años** (recomendado: SEO, branding, evita renovaciones anuales)
- Costo estimado: **$150.000 - $180.000 CLP** (5 años ~ $30-36k/año)
- Pago: Webpay / Transferencia / Servipag

### 3. Configurar DNS en Vercel (Post-propagación 1-24h)
```
Vercel Dashboard → Project → Settings → Domains → Add
→ teddybearshop.cl
→ www.teddybearshop.cl
```
Vercel asigna nameservers:
- `ns1.vercel-dns.com`
- `ns2.vercel-dns.com`

### 4. Cambiar NS en NIC Chile
- NIC Chile → "Mis Dominios" → `teddybearshop.cl` → "Modificar"
- Servidores de Nombres → "Usar servidores de nombres personalizados"
- Ingresar: `ns1.vercel-dns.com` y `ns2.vercel-dns.com`
- Guardar → Propagación DNS: 1-24 horas

### 5. Verificar SSL
- `https://teddybearshop.cl` → 🔒 Candado verde
- `https://www.teddybearshop.cl` → Redirect a apex

### 6. Actualizar Variables Entorno Vercel
```
VITE_SITE_URL=https://teddybearshop.cl
NEXT_PUBLIC_SITE_URL=https://teddybearshop.cl
SUPABASE_URL=https://[project].supabase.co
SUPABASE_ANON_KEY=[key]
RESEND_API_KEY=[key]
WEBPAY_COMMERCE_CODE=[code]
WEBPAY_API_KEY=[key]
```

### 7. Configurar Resend (Emails Transaccionales)
- Resend Dashboard → Domains → Add `teddybearshop.cl`
- DKIM: Copiar 2 registros CNAME → NIC Chile → Zona DNS → Agregar
- SPF: `v=spf1 include:_spf.resend.com ~all` → TXT @
- DMARC: `v=DMARC1; p=quarantine; rua=mailto:dmarc@teddybearshop.cl` → TXT _dmarc

---

## Contactos NIC Chile
- **Web**: https://www.nic.cl/
- **Clientes**: https://clientes.nic.cl/
- **Teléfono**: +56 2 2940 7700 (Lun-Jue 8:30-17:45, Vie 8:30-14:50)
- **Email**: admincl@nic.cl / techcl@nic.cl
- **WHOIS**: https://www.nic.cl/registry/Whois.do

---

## Costos Referenciales 2026
| Período | Costo Aprox CLP |
|---------|-----------------|
| 1 año | $30.000 - $35.000 |
| 2 años | $60.000 - $70.000 |
| **5 años** | **$150.000 - $180.000** ⭐ RECOMENDADO |
| 10 años | $300.000 - $350.000 |

---

## Desbloquea Issues
| Issue | Título | Dependencia |
|-------|--------|-------------|
| #12 | TED-19 Setup Dominio .cl + Prod | Dominio registrado + DNS |
| #18 | TED-11 Operaciones Lanzamiento | Dominio para emails |
| #28 | TED-23 Production Deploy | Dominio + Vercel Prod + Supabase Prod |

---

## Checklist Ejecución
- [ ] Cuenta NIC Chile creada
- [ ] Dominio `teddybearshop.cl` inscrito (5 años)
- [ ] Pago confirmado
- [ ] NS cambiados a Vercel en NIC Chile
- [ ] DNS propagado (verificar `dig teddybearshop.cl NS`)
- [ ] SSL activo en Vercel
- [ ] Variables entorno actualizadas en Vercel
- [ ] Resend configurado + DKIM/SPF/DMARC en NIC Chile
- [ ] Test email transaccional enviado
- [ ] Issues #12, #18, #28 desbloqueados/actualizados

---

**Responsable**: CEO / Founding Engineer
**Deadline**: **HOY 2026-07-18** — Cada día de retraso = 1 día menos para lanzamiento septiembre
**Próximo Checkpoint**: Mañana 2026-07-19 — Confirmar registro + primeras respuestas proveedores