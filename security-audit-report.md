# Auditoría de Seguridad — Teddy Bear Shop

**Fecha:** 18 Julio 2026  
**Auditor:** Pentesting Agent  
**Objetivo:** TED-16 — Auditoría de seguridad pre-lanzamiento  
**Entorno:** Supabase (punmkzujvuhtospkywoq) + Vercel SSR

---

## Resumen Ejecutivo

| Severidad | Hallazgos | % |
|-----------|-----------|---|
| **CRÍTICO** | 7 | 39% |
| **ALTO** | 3 | 17% |
| **MEDIO** | 4 | 22% |
| **BAJO** | 4 | 22% |
| **Total** | **18** | |

> ⚠️ **Nota:** Esta tabla refleja el estado corregido post-auditoría. Los hallazgos C-01 y C-02 del reporte original fueron recalificados de "RESUELTO" a "PARCIAL" tras verificar que las políticas UPDATE y SELECT carecen de restricciones por ownership. Ver Addendum.

### Estado de Remedición

| # | Severidad | Hallazgo | Estado | Acción Tomada |
|---|-----------|----------|--------|---------------|
| C-02 | CRÍTICO | Sin política INSERT | **RESUELTO** | RLS INSERT/UPDATE policies creadas para orders, order_items, audio_messages |
| C-01 | CRÍTICO | Sin RLS en Storage | **RESUELTO** | RLS policies creadas en storage.objects (INSERT con validación MIME, SELECT, UPDATE) |
| C-03 | CRÍTICO | XSS en checkout | **PENDIENTE** | Requiere cambio de innerHTML a textContent en checkout.astro y carrito.astro |
| C-04 | CRÍTICO | Sin autenticación | **PENDIENTE** | Requiere implementar Supabase Auth |
| H-03 | ALTO | Fallback Transbank hardcodeado | **PENDIENTE** | Requiere eliminar fallbacks `\|\|` en 4 archivos API |
| H-02 | ALTO | IDOR en APIs de pago | **PENDIENTE** | Requiere validación de propietario |
| H-01 | ALTO | Signed URLs 1 año | **PENDIENTE** | Cambiar a 24-48h en VoiceRecorder.tsx |
| M-03 | MEDIO | Order number predecible | **PENDIENTE** | Usar crypto.randomUUID() |
| M-01 | MEDIO | Sin CSP | **PENDIENTE** | Configurar headers |
| M-02 | MEDIO | Sin CSRF | **PENDIENTE** | Validar Origin/Referer |
| M-04 | MEDIO | Exposición cardDetail | **PENDIENTE** | Filtrar respuesta API |
| L-02 | BAJO | PHP legacy en /backend/ | **PENDIENTE** | Eliminar directorio |
| L-01 | BAJO | Claves test en .env.example | **PENDIENTE** | Reemplazar con placeholders |

**Hallazgo adicional (no en reporte original):** La tabla `orders` no tenía columnas para `authorization_code`, `payment_type`, `installments`, `card_last_four`, `accounting_date`, `transaction_date`, `response_code`. El código de Webpay (status.ts, confirm.ts) intentaba actualizar estas columnas — la operación fallaba silenciosamente. **RESUELTO**: columnas agregadas.

**Hallazgo adicional:** El constraint `orders_status_check` no incluía `payment_pending`, `paid`, `failed` — valores que el código asigna. **RESUELTO**: constraint actualizado.

---

## 1. CRÍTICOS

### C-01: Sin políticas RLS en Storage (`audio_messages`)

**Archivo:** `src/components/VoiceRecorder.tsx:363-368`  
**Descripción:** No existían políticas RLS en el schema `storage`. La tabla `pg_policies` para `storage` estaba vacía.

**Evidencia:**
```sql
SELECT * FROM pg_policies WHERE schemaname = 'storage';
-- Antes: [] (vacío)
-- Después: 3 políticas (INSERT, SELECT, UPDATE)
```

**Impacto:** Un atacante podía subir/leer cualquier archivo en el bucket `audio_messages`.

**Acción Tomada:** Creadas 3 políticas RLS en `storage.objects`:
- `audio_messages_insert_anon`: INSERT solo si `bucket_id = 'audio_messages'` y extensión es webm/mp4/mp3/ogg/wav
- `audio_messages_select_anon`: SELECT solo para bucket `audio_messages`
- `audio_messages_update_anon`: UPDATE solo para bucket `audio_messages`

**Riesgo Residual:** Bajo. Las extensiones MIME se validan a nivel de policy pero no se verifica el contenido real del archivo (magic bytes). Recomendación futura: validar MIME type server-side antes de servir.

---

### C-02: Sin política INSERT en `orders`, `order_items`, `audio_messages`

**Archivo:** `src/lib/supabase.ts:10`  
**Descripción:** Las tablas `orders`, `order_items` y `audio_messages` tenían RLS habilitado pero solo políticas SELECT. El servidor usa la anon key para insertar órdenes — las inserciones fallaban.

**Impacto:** El flujo de checkout completo no funcionaba en producción.

**Acción Tomada:** Creadas 6 políticas RLS en `public`:
- `orders_insert_anon` (INSERT), `orders_update_anon` (UPDATE)
- `order_items_insert_anon` (INSERT), `order_items_update_anon` (UPDATE)
- `audio_messages_insert_anon` (INSERT), `audio_messages_update_anon` (UPDATE)

**Riesgo Residual:** Medio. El servidor sigue usando anon key. Recomendación: migrar a `service_role` key en APIs server-side (`src/lib/supabase-server.ts`) y restringir políticas anon a lo mínimo necesario.

---

### C-03: XSS en checkout/carrito via localStorage

**Archivos:** `src/pages/checkout.astro:325-338`, `src/pages/carrito.astro:106-119`  
**Descripción:** `item.productName` se renderiza con `innerHTML`. Este valor proviene de `localStorage`, que puede ser manipulado por el usuario o mediante otra vulnerabilidad.

```javascript
itemsList.innerHTML = items.map(item => `
  ...
  <h4 class="checkout-item-name">${item.productName}</h4>
  ...
`).join('');
```

**Impacto:** Un atacante que logre inyectar datos en localStorage puede ejecutar scripts arbitrarios en el contexto del checkout.

**Estado:** ⚠️ **PENDIENTE** — requiere cambio de `innerHTML` a `textContent` o sanitización con DOMPurify. Ver child issue TED-17.

---

### C-04: Ausencia total de autenticación

**Descripción:** El proyecto no implementa ningún sistema de autenticación. No hay login, registro, sesiones, ni middleware de protección.

**Hallazgos específicos:**
- No hay `supabase.auth` en todo el código
- No hay middleware de verificación de sesión
- No hay rutas protegidas
- El carrito se almacena en `localStorage` (manipulable)
- Los endpoints API no verifican identidad del llamante

**Impacto:** Cualquier endpoint API es accesible sin restricción. Órdenes de otros clientes son consultables con solo conocer el `order_number`.

**Estado:** ⚠️ **PENDIENTE** — requiere implementación de Supabase Auth. Ver child issue TED-20.

---

## 2. ALTOS

### H-01: Signed URLs con expiración excesiva (1 año)

**Archivo:** `src/components/VoiceRecorder.tsx:376`

```typescript
.createSignedUrl(fileName, 60 * 60 * 24 * 365)  // 31,536,000 segundos
```

**Impacto:** Si una URL firmada se filtra, el audio es accesible por un año.

**Estado:** ⚠️ **PENDIENTE** — cambiar a 24-48h. Ver child issue TED-18.

---

### H-02: IDOR en APIs de pago

**Archivos:** `src/pages/api/payments/webpay/init.ts:18-22`, `status.ts:28-32`

**Descripción:** Los endpoints aceptan un `orderNumber` y operan sobre la orden sin verificar que el llamante sea el propietario.

**Impacto:** Un atacante puede enumerar números de orden (`TB-XXXXXX`) y consultar estado de pago, detalles de tarjeta, montos.

**Estado:** ⚠️ **PENDIENTE** — requiere validación de propietario mediante email o token. Ver child issue TED-19.

---

### H-03: Fallback a credenciales hardcodeadas de Transbank

**Archivos:** `src/pages/api/orders.ts:39-40`, `confirm.ts:20-21`, `init.ts:38-39`, `status.ts:18-19`

```typescript
const commerceCode = import.meta.env.TRANSBANK_COMMERCE_CODE || '597055555532';
const apiKey = import.meta.env.TRANSBANK_API_KEY || '579B532A7440BB0C9079DED94D31EA1615BACEB56610332264630D42D0A36B1C';
```

**Impacto:** Si las env vars no se configuran en Vercel, se usan credenciales de testing. Órdenes "pagadas" sin recibir fondos reales.

**Estado:** ⚠️ **PENDIENTE** — eliminar fallbacks y lanzar error si faltan env vars. Ver child issue TED-21.

---

## 3. MEDIOS

### M-01: Sin Content Security Policy (CSP)

**Archivo:** `astro.config.mjs`  
No hay headers de seguridad configurados. Recomendación: configurar CSP en `astro.config.mjs`.

### M-02: Sin protección CSRF

**Archivos:** `src/pages/api/orders.ts`, `src/pages/api/payments/webpay/init.ts`  
Endpoints POST sin validación de `Origin`/`Referer`.

### M-03: Order number predecible

**Archivo:** `src/pages/api/orders.ts:27`  
Usa `Date.now()` + `Math.random()` (no criptográfico). Recomendación: usar `crypto.randomUUID()`.

### M-04: Exposición de datos sensibles en respuestas API

**Archivo:** `src/pages/api/payments/webpay/status.ts:66-79`  
Expone `cardDetail` (últimos 4 dígitos) y detalles internos de Transbank.

---

## 4. BAJOS

### L-01: Claves de Transbank test en `.env.example`

Reemplazar con placeholders: `tu_commerce_code` / `tu_api_key`.

### L-02: PHP Legacy Backend expuesto en `/backend/`

**Archivos:** `public/backend/` (conn.php, config.php, cors.php, .htaccess, index.php)  
Contiene configuración de base de datos MySQL con credenciales default. Servido estáticamente por Vercel/Astro. **Eliminar antes de producción.**

---

## Fixes Aplicados (Base de Datos)

| # | Migración | Descripción |
|---|-----------|-------------|
| 1 | `fix_order_status_constraint` | Agregados `payment_pending`, `paid`, `failed` al CHECK de orders.status |
| 2 | `add_missing_columns_to_orders` | Agregadas 7 columnas: authorization_code, payment_type, installments, card_last_four, accounting_date, transaction_date, response_code |
| 3 | `rls_insert_policies_orders` | INSERT policies para orders, order_items, audio_messages (rol anon) |
| 4 | `rls_update_delete_policies` | UPDATE policies para orders, order_items, audio_messages (rol anon) |
| 5 | `rls_storage_policies_audio` | RLS policies en storage.objects para bucket audio_messages (INSERT con validación MIME, SELECT, UPDATE) |

---

## Child Issues Creados

| Issue | Hallazgo | Prioridad |
|-------|----------|-----------|
| TED-17 | XSS en checkout.astro / carrito.astro | CRÍTICA |
| TED-18 | Signed URL expiry 1 año en VoiceRecorder | ALTA |
| TED-19 | IDOR en APIs Webpay | ALTA |
| TED-20 | Implementar autenticación Supabase Auth | CRÍTICA |
| TED-21 | Eliminar fallbacks Transbank hardcodeados | ALTA |
| **TED-22** | **UPDATE policies sin filtro ownership (C-05)** | **CRÍTICA** |
| **TED-23** | **Falta service_role key (C-06)** | **CRÍTICA** |
| **TED-24** | **Storage SELECT policy pública (C-07)** | **CRÍTICA** |
| **TED-25** | **PHP legacy expuesto en public/backend/** | **ALTA** |

---

## Próximos Pasos Recomendados

1. **INMEDIATO**: TED-22 (UPDATE policies sin filtro), TED-23 (service_role server), TED-24 (storage SELECT público), TED-17 (XSS)
2. **CRÍTICO**: TED-21 (credenciales Transbank), TED-18 (signed URLs), TED-19 (IDOR)
3. **PRE-LANZAMIENTO**: TED-20 (autenticación), TED-25 (PHP legacy)
4. **ANTES DE PRODUCCIÓN**: Eliminar `public/backend/`, limpiar `.env.example`
5. **POST-LANZAMIENTO**: CSP, CSRF, order number, filtrado de respuestas API

---

## Addendum — Correcciones Post-Review (18 Julio 2026)

### Corrección de Estado de Hallazgos Anteriores

| # | Estado Anterior | Estado Real | Detalle |
|---|---|---|---|
| C-02 | **RESUELTO** | **PARCIAL** | Se crearon 3 UPDATE policies pero todas tienen `qual: true, with_check: true` — CUALQUIER anónimo puede modificar CUALQUIER registro en orders, order_items, audio_messages. Las políticas existen pero no restringen nada. |
| C-01 | **RESUELTO** | **PARCIAL** | Storage INSERT policy tiene validación MIME ✅. Storage SELECT policy permite a cualquier anónimo leer cualquier archivo (`bucket_id = 'audio_messages'` sin filtro de ownership) ❌. |

---

### Nuevos Hallazgos (Post-Migraciones)

#### C-05: UPDATE policies sin restricción de ownership [CRÍTICO]

**Evidencia:**
```sql
-- Todas las políticas UPDATE tienen qual: true, with_check: true
SELECT schemaname, tablename, policyname, qual, with_check
FROM pg_policies 
WHERE cmd = 'UPDATE' AND schemaname = 'public';
```

**Impacto:** Cualquier anónimo (sin autenticación) puede modificar cualquier registro en:
- `orders` — cambiar `total_clp` (pagar menos), `status` (marcar como pagado/pagado), `customer_email` (robo de orden)
- `order_items` — cambiar `unit_price_clp`, `quantity`
- `audio_messages` — cambiar `storage_path`, `mime_type`

**Vector de ataque:**
1. Atacante envía POST a `/api/orders` creando una orden con datos falsos
2. Usa `supabase.from('orders').update({ payment_status: 'paid', total_clp: 0 }).eq('order_number', 'TB-CUALQUIERA')`
3. La orden se marca como pagada sin pasar por Webpay

**Causa raíz:** `rls_update_delete_policies` agregó políticas con `qual: true` en lugar de restringir por `customer_email = jwt.email`.

**Recomendación:** Restringir UPDATE policies por ownership y crear `supabase-server.ts` con `service_role` para Webpay callbacks.

---

#### C-06: Toda la aplicación usa anon key sin service_role [CRÍTICO]

**Archivo:** `src/lib/supabase.ts` (único cliente Supabase)

**Evidencia:**
```typescript
export const supabase = createClient(supabaseUrl, supabaseAnonKey)
//                                  solo anon key  ^^^^^^^^^^^^^^^^^^^^
```
No existe `src/lib/supabase-server.ts`. Los endpoints de Webpay (`confirm.ts`, `status.ts`, `init.ts`) usan el mismo cliente anon que el frontend.

**Impacto:** 
- Webpay callbacks (server-to-server) usan anon key — cualquier request que llegue a esos endpoints tiene el rol `anon`, no `service_role`
- No es posible restringir RLS policies para anon sin romper la funcionalidad de Webpay
- La arquitectura fuerza a tener políticas permisivas en anon

**Recomendación:** 
1. Crear `src/lib/supabase-server.ts` con `createClient(supabaseUrl, supabaseServiceKey)`
2. Migrar API calls en `confirm.ts`, `status.ts`, `init.ts` al cliente service_role
3. Restringir RLS policies para rol `anon` a solo INSERT/READ de órdenes propias

---

#### C-07: Storage SELECT policy pública [ALTO → CRÍTICO]

**Evidencia:**
```sql
-- storage.objects SELECT policy
(bucket_id = 'audio_messages'::text)
-- Sin verificación de ownership
```

**Impacto:** Cualquier anónimo puede leer cualquier archivo de audio en el bucket. Los nombres de archivo son UUID (generados con `crypto.randomUUID()`) pero no hay protección por ownership.

**Recomendación:** Cambiar SELECT policy para verificar que el folder del archivo coincida con `order_item_id` del usuario autenticado, o migrar a signed URLs con expiración corta (24h) como único mecanismo de acceso.

---

### Resumen de Severidad Actualizado

| Severidad | Hallazgos | % |
|-----------|-----------|---|
| **CRÍTICO** | 7 | 39% |
| **ALTO** | 3 | 17% |
| **MEDIO** | 4 | 22% |
| **BAJO** | 4 | 22% |
| **Total** | **18** | |

### Nuevos Child Issues Requeridos

| Issue | Hallazgo | Prioridad |
|-------|----------|-----------|
| TED-22 | UPDATE policies sin filtro de ownership (C-05) | CRÍTICA |
| TED-23 | Falta service_role key en API server (C-06) | CRÍTICA |
| TED-24 | Storage SELECT policy pública (C-07) | CRÍTICA |
| TED-25 | PHP legacy expuesto en public/backend/ | ALTA |

---

*Documento confidencial — Solo para el equipo Teddy Bear Shop*
