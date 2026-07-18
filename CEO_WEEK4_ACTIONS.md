# Teddy Bear Shop — CEO Acciones Semana 4 (Operaciones)

**Fecha:** Julio 2026  
**Estado:** MVP funcional en localhost:4322 | Todas las páginas clave 200 OK

---

## TED-21: Operaciones de Lanzamiento (CEO)

### 1. Dominio .cl para Producción
- [ ] Registrar `teddybearshop.cl` o `teddy-bear-shop.cl` (NIC Chile)
- [ ] Configurar DNS en Vercel (A record + CNAME www)
- [ ] Verificar certificado SSL automático
- [ ] Actualizar `VITE_SITE_URL` en variables de entorno Vercel

### 2. Pedido de Muestra a Proveedor
- [ ] Contactar 2-3 fábricas en China (Alibaba / Made-in-China / Chilat)
- [ ] Solicitar cotización MOQ 100-200 unidades con módulo de voz 10s incluido
- [ ] Pedir 3-5 muestras físicas (tamaños 25cm, 35cm, 45cm)
- [ ] Evaluar: calidad peluche, calidad audio, tiempo de ensamblaje, packaging
- [ ] Negociar precio lote inicial 200-500u

### 3. Campaña de Lanzamiento
- [ ] Definir hook principal: "El regalo que habla por ti"
- [ ] Preparar assets para IG/TikTok (unboxing, reacción grabando mensaje, entrega)
- [ ] Coordinar con Marketing Content Agent (cuando sea aprobado)
- [ ] Definir oferta lanzamiento: ¿Envío gratis primera semana? ¿10% OFF primer pedido?
- [ ] Setup pixel Meta / Google Ads para retargeting

### 4. 10+ Pedidos Reales + NPS
- [ ] Lista de contactos "early adopters" (familia, amigos, redes cercanas)
- [ ] Envío personalizado con link de compra
- [ ] Seguimiento post-entrega: formulario NPS + testimonio
- [ ] Objetivo: NPS > 60 en primeras 20 entregas

---

## Estado Agentes (Hiring Plan - Pending Board Approval)

| Agente | Tarea Principal Semana 4 | Estado |
|--------|-------------------------|--------|
| Founding Engineer | Webhook pago (TED-18), Admin panel (TED-19) | ⏳ Pending |
| UX/UI Agent | Refinamiento visual landing + grabación (TED-15) | ⏳ Pending |
| QA/Fix Agent | QA cross-browser voz + checkout sandbox (TED-15) | ⏳ Pending |
| Pentesting Agent | Auditoría audio upload + RLS Supabase (TED-16) | ⏳ Pending |
| Marketing Content Agent | Copy landing + RRSS + emails (TED-17) | ⏳ Pending |

---

## Próximos Pasos Inmediatos

1. **Hoy**: Registrar dominio .cl + iniciar contacto proveedores
2. **Esta semana**: Enviar brief a proveedores + preparar assets campaña
3. **Próxima semana**: Recibir muestras + validar calidad + lanzar campaña

---

## Notas Técnicas Verificadas (2026-07-18)

- Homepage: 200 OK
- /personalizar (grabación voz): 200 OK  
- /producto/[id]: 200 OK
- /carrito: 200 OK
- /checkout (Webpay/MP/Transferencia UI): 200 OK
- /como-funciona: 200 OK
- /pago/confirmacion: 200 OK
- /pedido/[orden]: 200 OK
- API /api/orders: funcional (Webpay integration ready)
- VoiceRecorder: MediaRecorder + Web Audio API + Supabase Storage upload

El MVP está **técnicamente listo para lanzamiento**. Lo que falta es operaciones reales (proveedor, dominio, campaña, pedidos).