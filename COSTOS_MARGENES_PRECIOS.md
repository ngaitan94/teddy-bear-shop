# Teddy Bear Shop — Costos, Márgenes y Precio Final

> Documento de referencia para fijar precios del MVP.
> Julio 2026 — Investigación de mercado y cotizaciones de proveedores.

---

## 1. Estructura de Costos por Unidad

### 1.1 Costo FOB (puesto en fábrica China)

| Componente | Pequeño 25cm | Mediano 35cm ★ | Grande 45cm |
|---|---|---|---|
| Peluche (calidad premium, felpa suave) | $3.50 USD | $5.00 USD | $8.00 USD |
| Módulo de voz grabable (10-30 seg) | $1.50 USD | $2.00 USD | $2.50 USD |
| Ensamblaje (fábrica) | $0.50 USD | $0.80 USD | $1.00 USD |
| Packaging básico (caja individual) | $0.50 USD | $1.00 USD | $1.20 USD |
| **Total FOB** | **$6.00 USD** | **$8.80 USD** | **$12.70 USD** |

> **Fuente:** Alibaba / Made-in-China / Chilat (cotizaciones Jul 2026). Módulos de voz desde $0.50-$2.50 USD (MOQ 100-1000u). Peluches calidad exportación desde $3.50-$8.00 USD según tamaño.

### 1.2 Costos de Importación (China → Chile)

| Concepto | Base | Mediano 35cm |
|---|---|---|
| Flete marítimo LCL (Shanghai → San Antonio) | ~$150/m³ (~100u/m³) | $1.50 USD |
| Seguro (0.4% valor FOB) | $0.04 USD | $0.04 USD |
| Despacho aduanero (prorrateado 500u) | ~$200/embarque | $0.40 USD |
| Arancel (partida 950300 — juguetes) | **0%** (TLC Chile-China) | $0.00 USD |
| IVA 19% sobre (CIF + arancel) | | $2.05 USD |
| **Total landed** | | **~$12.79 USD** |

> **Tipo de cambio referencia:** 1 USD = $950 CLP (Julio 2026)

### 1.3 Costo Landed en CLP

| Tamaño | Costo Landed USD | Costo Landed CLP |
|---|---|---|
| Pequeño 25cm | ~$9.20 USD | ~$8.740 CLP |
| **Mediano 35cm ★** | **~$12.80 USD** | **~$12.160 CLP** |
| Grande 45cm | ~$18.70 USD | ~$17.770 CLP |

---

## 2. Packaging (Upsell / Cross-sell)

### 2.1 Opciones de Packaging

| Tipo | Costo FOB | Costo Landed CLP | Precio Venta Sugerido |
|---|---|---|---|
| Caja básica (incluida) | $1.00 USD | ~$1.400 CLP | Incluida en el precio |
| Caja premium (luces LED + mensaje impreso) | $2.50 USD | ~$3.300 CLP | **+$7.990 CLP** |
| Gift set (bolsa térmica + tarjeta impresa) | $1.50 USD | ~$2.100 CLP | **+$4.990 CLP** |
| Tarjeta impresa (solo) | $0.50 USD | ~$800 CLP | **+$1.990 CLP** |
| Lazo decorativo especial | $0.30 USD | ~$500 CLP | **+$990 CLP** |

### 2.2 Margen de Packaging

| Producto | Costo | Venta | Margen Bruto |
|---|---|---|---|
| Caja premium | $3.300 | $7.990 | **58.7%** |
| Gift set | $2.100 | $4.990 | **57.9%** |
| Tarjeta impresa | $800 | $1.990 | **59.8%** |
| Lazo decorativo | $500 | $990 | **49.5%** |

---

## 3. Envío a Domicilio (Chile)

| Zona | Costo real (Starken/Chilexpress) | Cargo al cliente | Subsidios |
|---|---|---|---|
| Santiago (RM) | $3.500 - $4.500 CLP | $3.990 CLP | Ninguno |
| Regiones zona centro | $4.500 - $6.000 CLP | $5.990 CLP | $0 |
| Regiones extremas | $6.000 - $10.000 CLP | $7.990 CLP | $0 |
| **Envío gratis (promo)** | — | $0 CLP | Sobre $50.000+ |

> Estrategia: **El cliente paga envío** a precio real (sin markup). Envío gratis sobre $50.000 para incentivar carrito promedio más alto.

---

## 4. Comisiones y Costos Fijos

### 4.1 Costos Transaccionales

| Concepto | % | Por venta de $34.990 |
|---|---|---|
| Transbank Webpay Plus (comisión) | 2.5% - 3.2% | ~$1.050 CLP |
| Fixed fee Transbank | $150 CLP | $150 CLP |
| **Total gateway** | **~3.0%** | **~$1.200 CLP** |

### 4.2 Costos Operativos Mensuales

| Concepto | Monto mensual | Por venta (100 ventas/mes) |
|---|---|---|
| Vercel Pro | $20 USD (~$19.000 CLP) | $190 CLP |
| Supabase Pro | $25 USD (~$23.750 CLP) | $238 CLP |
| Resend (email transaccional) | $15 USD (~$14.250 CLP) | $143 CLP |
| Dominio .cl | ~$1.500/mes | $15 CLP |
| **Total plataforma** | **~$58.500 CLP/mes** | **~$586 CLP/venta** |

---

## 5. Precios Finales Sugeridos

### 5.1 Producto Core (Peluche Mediano 35cm)

| Concepto | CLP |
|---|---|
| Costo landed unitario | $12.160 |
| Comisión gateway (~3%) | $1.050 |
| Costo plataforma prorrateado | $586 |
| **Costo total unitario (sin envío)** | **~$13.800 CLP** |

| Estrategia | Markup | Precio Venta | Margen Bruto |
|---|---|---|---|
| **Recomendado** | **2.5x sobre landed** | **$34.990 CLP** | **60.5%** |
| Premium | 3.0x sobre landed | $39.990 CLP | 65.5% |
| Accesible (lanzamiento) | 2.2x sobre landed | $29.990 CLP | 54.0% |

**Precio recomendado para el MVP: $34.990 CLP**

### 5.2 Precios por Tamaño

| Tamaño | Costo Landed | Precio Venta | Margen |
|---|---|---|---|
| Pequeño (25cm) | $8.740 | **$24.990** | 65.0% |
| **Mediano (35cm) ★** | **$12.160** | **$34.990** | **65.3%** |
| Grande (45cm) | $17.770 | **$49.990** | 64.5% |

### 5.3 Combinaciones Comunes

| Producto | Precio |
|---|---|
| Peluche mediano solo (caja básica) | $34.990 |
| Peluche mediano + caja premium | $42.980 |
| Peluche mediano + gift set | $39.980 |
| Peluche mediano + caja premium + lazo | $43.970 |
| Peluche grande + caja premium + tarjeta | $59.970 |
| **Bundle navideño: 2 medianos + 2 gift sets** | **$79.960** |

---

## 6. Análisis de Margen por Canal / Escenario

### 6.1 Escenario Base (100 ventas/mes — Mes 1 post-lanzamiento)

| Concepto | Por unidad | Por mes (100u) |
|---|---|---|
| Ingreso (precio $34.990) | $34.990 | $3.499.000 |
| COGS (costo landed $12.160) | -$12.160 | -$1.216.000 |
| Gateway (3%) | -$1.050 | -$105.000 |
| Plataforma | -$586 | -$58.500 |
| **Margen bruto** | **$21.194** | **$2.119.400** |
| % Margen bruto | **60.6%** | — |

### 6.2 Escenario con Upsell (asumiendo 35% compra packaging)

| Tipo | % ventas | Precio promedio adicional |
|---|---|---|
| Solo peluche | 65% | $0 |
| Con packaging upsell | 35% | +$6.990 (promedio ponderado) |
| **Ticket promedio** | | **~$37.440 CLP** |

### 6.3 Proyección de Rentabilidad

| Métrica | Mes 1 (50u) | Mes 3 (200u) | Mes 6 (500u) |
|---|---|---|---|
| Ingresos totales | $1.872.000 | $7.488.000 | $18.720.000 |
| COGS total | -$608.000 | -$2.432.000 | -$6.080.000 |
| Gateway | -$56.160 | -$224.640 | -$561.600 |
| Plataforma | -$58.500 | -$58.500 | -$58.500 |
| **Margen bruto total** | **$1.149.340** | **$4.772.860** | **$12.019.900** |

---

## 7. Comparación Competitiva

| Competidor | Producto | Precio | Notas |
|---|---|---|---|
| **Teddy Bear Shop** | Peluche 35cm + voz 10s | **$34.990** | Digital, grabación web |
| Message in a Cuddle (España) | Peluche 45cm + voz | €29.95 (~$31.000) | No venden en Chile |
| Ositos de Lu (Chile) | Peluche + audio | $8.000-$27.000 | Más básico, menos tecnológico |
| MercadoLibre (genérico) | Peluche + módulo grabable | $15.000-$25.000 | Sin personalización digital |

**Teddy Bear Shop se posiciona como la opción PREMIUM digital**: el precio refleja:
1. Personalización vía web (no hay que enviar audio aparte)
2. Calidad superior del peluche + módulo de voz
3. Experiencia de unboxing con packaging cuidado
4. Garantía y soporte local (Chile)

---

## 8. Recomendaciones y Próximos Pasos

### Precios para el Lanzamiento

| SKU | Precio CLP |
|---|---|
| Peluche Pequeño Oso 25cm | $24.990 |
| Peluche Mediano Oso 35cm | $34.990 |
| Peluche Mediano Conejo 35cm | $34.990 |
| Peluche Mediano Perro 35cm | $34.990 |
| Peluche Grande Oso 45cm | $49.990 |
| Packaging Premium (caja con luces) | +$7.990 |
| Gift Set (bolsa + tarjeta) | +$4.990 |
| Tarjeta impresa | +$1.990 |
| Lazo decorativo | +$990 |
| Envío RM | $3.990 |
| Envío Regiones | $5.990 - $7.990 |

### Próximos Pasos

1. ✅ **Validar con proveedores** — Cotizar MOQ real con 2-3 fábricas en China (peluche + módulo ensamblado)
2. ⏳ **Pedido de muestra** — Solicitar 3-5 muestras de distintos tamaños/colores para evaluar calidad
3. ⏳ **Negociar precios** — Pedir pricing para lote inicial de 200-500 unidades
4. ⏳ **Configurar en la web** — Actualizar seed/products.ts con los precios finales
5. ⏳ **Definir promos de lanzamiento** — ¿Envío gratis primera semana? ¿10% OFF primer pedido?
