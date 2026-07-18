# MVP Roadmap - User Stories Breakdown

## Contexto
Teddy Bear Shop - E-commerce de peluches personalizables con mensaje de voz (max 10 seg), orientado al público chileno.

## Fase 1: Core MVP (Semanas 1-3) ✅ ~95% completado

### Épica 1: Catálogo y Selección de Peluche
| ID | User Story | Criterios de Aceptación | Prioridad |
|----|------------|------------------------|-----------|
| US-01 | Como cliente, quiero ver una galería de peluches disponibles con fotos, precios y descripciones | - Grid responsive con 3+ peluches<br>- Foto principal + galería<br>- Precio en CLP<br>- Stock visible | Must |
| US-02 | Como cliente, quiero seleccionar un peluche y ver su detalle | - Página de detalle con zoom imagen<br>- Descripción completa<br>- Botón "Personalizar" | Must |

### Épica 2: Grabación de Mensaje de Voz
| ID | User Story | Criterios de Aceptación | Prioridad |
|----|------------|------------------------|-----------|
| US-03 | Como cliente, quiero grabar un mensaje de voz (máx 10 seg) desde el navegador | - Botón grabar/parar<br>- Temporizador visible (10 seg)<br>- Preview antes de confirmar<br>- Funciona en mobile/desktop | Must |
| US-04 | Como cliente, quiero re-grabar mi mensaje si no me gusta | - Botón "Volver a grabar"<br>- Limpia grabación anterior | Must |
| US-05 | Como cliente, quiero escuchar mi mensaje antes de confirmar | - Player de audio con la grabación | Must |

### Épica 3: Packaging y Upselling/Cross-selling
| ID | User Story | Criterios de Aceptación | Prioridad |
|----|------------|------------------------|-----------|
| US-06 | Como cliente, quiero elegir packaging (caja estándar, premium, temática) | - 3+ opciones visuales<br>- Precio adicional visible<br>- Preview del packaging | Must |
| US-07 | Como cliente, quiero agregar accesorios (tarjeta, lazo, sticker) | - Checklist de add-ons<br>- Precio unitario<br>- Total actualizado en tiempo real | Should |

### Épica 4: Checkout y Pago
| ID | User Story | Criterios de Aceptación | Prioridad |
|----|------------|------------------------|-----------|
| US-08 | Como cliente, quiero completar mi compra con datos de envío (Chile) | - Formulario: nombre, email, teléfono, dirección, región, comuna | Must |
| US-09 | Como cliente, quiero pagar con Webpay/Transbank (Chile) | - Integración Transbank completa<br>- Redirección y retorno<br>- Manejo de errores | Must |
| US-10 | Como cliente, quiero ver resumen de mi pedido antes de pagar | - Detalle: peluche + mensaje + packaging + add-ons + envío<br>- Total final en CLP | Must |

### Épica 5: Confirmación y Seguimiento
| ID | User Story | Criterios de Aceptación | Prioridad |
|----|------------|------------------------|-----------|
| US-11 | Como cliente, quiero recibir confirmación por email con número de pedido | - Email automático post-pago<br>- Número de orden único<br>- Resumen completo | Must |
| US-12 | Como cliente, quiero verificar el estado de mi pedido | - Página "Mi pedido" con número de orden + email<br>- Estados: Confirmado → En producción → Enviado → Entregado | Must |

---

## Fase 2: Launch & Polish (Semana 4) 🎯 EN PROGRESO

### Épica 6: Landing Page & Marketing
| ID | User Story | Criterios de Aceptación | Prioridad |
|----|------------|------------------------|-----------|
| US-13 | Como visitante, quiero entender la propuesta de valor en < 5 seg | - Hero con headline claro<br>- Video/demo del producto<br>- CTA principal "Crea el tuyo" | Must |
| US-14 | Como visitante, quiero ver testimonios y pruebas sociales | - 3+ testimonios reales<br>- Fotos de clientes (con permiso)<br>- Rating promedio | Should |
| US-15 | Como visitante, quiero FAQ sobre proceso, envíos, garantías | - Acordeón con 8+ preguntas<br>- Links a políticas | Must |

### Épica 7: SEO & Performance
| ID | User Story | Criterios de Aceptación | Prioridad |
|----|------------|------------------------|-----------|
| US-16 | Como owner, quiero Core Web Vitals en verde | - LCP < 2.5s<br>- INP < 200ms<br>- CLS < 0.1 | Must |
| US-17 | Como owner, quiero meta tags, sitemap, robots.txt | - Title/description únicas por página<br>- Open Graph + Twitter cards<br>- JSON-LD Product schema | Must |

### Épica 8: Analytics & Monitoreo
| ID | User Story | Criterios de Aceptación | Prioridad |
|----|------------|------------------------|-----------|
| US-18 | Como owner, quiero tracking de funnel completo | - GA4 + Enhanced Ecommerce<br>- Eventos: view_product, start_recording, complete_recording, add_packaging, begin_checkout, purchase | Must |
| US-19 | Como owner, quiero alertas de errores en producción | - Sentry configurado<br>- Alertas en Slack/email | Must |

---

## Fase 3: Post-Launch (Mes 2+)

### Épica 9: Personalización Avanzada
| ID | User Story | Criterios de Aceptación | Prioridad |
|----|------------|------------------------|-----------|
| US-20 | Como cliente, quiero subir una foto para imprimir en el peluche/accesorio | - Upload de imagen<br>- Preview en mockup<br>- Validación formato/tamaño | Could |
| US-21 | Como cliente, quiero elegir forma del peluche (clásico, corazón, estrella) | - Selector visual de formas<br>- Precio diferenciado | Could |
| US-22 | Como cliente, quiero agregar accesorios físicos (gorro, bufanda, lentes) | - Catálogo de accesorios<br>- Compatibilidad por modelo | Could |

### Épica 10: Fidelización y Referidos
| ID | User Story | Criterios de Aceptación | Prioridad |
|----|------------|------------------------|-----------|
| US-23 | Como cliente, quiero programa de referidos (descuento por traer amigos) | - Link único por usuario<br>- Descuento ambos lados<br>- Dashboard de referidos | Should |
| US-24 | Como cliente recurrente, quiero cuenta con historial y reordenar rápido | - Login/registro<br>- Historial de pedidos<br>- "Reordenar" con mismos datos | Should |

### Épica 11: Operaciones y Escalabilidad
| ID | User Story | Criterios de Aceptación | Prioridad |
|----|------------|------------------------|-----------|
| US-25 | Como admin, quiero panel de gestión de pedidos | - Lista filtrable por estado<br>- Cambio de estado manual<br>- Exportar CSV | Must |
| US-26 | Como admin, quiero gestionar inventario de peluches/packaging | - Stock por variante<br>- Alertas stock bajo<br>- Entradas/salidas | Must |

---

## Métricas de Éxito por Fase

| Fase | Métrica Principal | Target |
|------|-------------------|--------|
| MVP (S1-3) | Checkout funcional end-to-end | 100% |
| Launch (S4) | Conversión landing → compra | >2% |
| Launch (S4) | Tiempo de carga página producto | <3s |
| Post-Launch (M2) | Pedidos/semana | 50+ |
| Post-Launch (M2) | NPS | >50 |

---

## Dependencias Técnicas Identificadas

1. **Audio recording** → MediaRecorder API + fallback para Safari
2. **Webpay** → Credenciales Transbank (integración + certificación)
3. **Email** → Resend/SendGrid + templates transaccionales
4. **Hosting** → Vercel/Netlify + edge functions para latency Chile
5. **Database** → Supabase/Postgres (pedidos, usuarios, productos)
6. **Storage** → Supabase Storage / S3 (audios, imágenes)

---

## Próximos Pasos Inmediatos (Esta Semana)

1. ✅ Validar build de producción pasa
2. 🔄 Configurar variables de entorno producción (Transbank, Resend, Supabase)
3. 🔄 Deploy a staging y testing E2E completo
4. 🔄 Certificación Webpay Transbank
5. 🔄 Configurar dominio + SSL + analytics
6. 🔄 Landing page final + FAQ + testimonios
7. 🔄 Go-live checklist y rollback plan