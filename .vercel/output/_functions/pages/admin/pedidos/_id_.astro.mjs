import { e as createComponent, l as renderComponent, r as renderTemplate, h as createAstro, m as maybeRenderHead, g as addAttribute, n as renderScript } from '../../../chunks/astro/server_CejyzmjX.mjs';
import 'piccolore';
import { $ as $$Layout } from '../../../chunks/Layout_weKmNM6D.mjs';
import { s as supabase } from '../../../chunks/supabase_BDtHFrlm.mjs';
/* empty css                                      */
export { renderers } from '../../../renderers.mjs';

const $$Astro = createAstro();
async function getStaticPaths() {
  return { fallback: "blocking" };
}
const $$id = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$id;
  const { id } = Astro2.params;
  const { data: order, error } = await supabase.from("orders").select("*, order_items(*, products(name, image_url), audio_message:audio_messages(*))").eq("id", id).single();
  if (error || !order) {
    return Astro2.redirect("/admin");
  }
  const audioSignedUrls = /* @__PURE__ */ new Map();
  for (const item of order.order_items || []) {
    if (item.audio_message?.storage_path) {
      try {
        const { data: signedUrl } = await supabase.storage.from("audio_messages").createSignedUrl(item.audio_message.storage_path, 3600);
        if (signedUrl) {
          audioSignedUrls.set(item.audio_message.id, signedUrl.signedUrl);
        }
      } catch (err) {
        console.error("Error generating signed URL:", err);
      }
    }
  }
  const statusColors = {
    pending: "#f59e0b",
    payment_pending: "#f97316",
    audio_pending: "#8b5cf6",
    audio_uploaded: "#3b82f6",
    processing: "#2563eb",
    shipped: "#10b981",
    delivered: "#059669",
    cancelled: "#ef4444"
  };
  const statusLabels = {
    pending: "Pendiente",
    payment_pending: "Pago Pendiente",
    audio_pending: "Audio Pendiente",
    audio_uploaded: "Audio Subido",
    processing: "En Preparaci\xF3n",
    shipped: "Enviado",
    delivered: "Entregado",
    cancelled: "Cancelado"
  };
  const validTransitions = {
    pending: ["audio_pending", "processing", "cancelled"],
    payment_pending: ["pending", "audio_pending", "processing", "cancelled"],
    audio_pending: ["audio_uploaded", "processing", "cancelled"],
    audio_uploaded: ["processing", "cancelled"],
    processing: ["shipped", "cancelled"],
    shipped: ["delivered", "cancelled"],
    delivered: [],
    cancelled: []
  };
  function formatPrice(price) {
    return "$" + price.toLocaleString("es-CL");
  }
  function formatDate(dateStr) {
    const d = new Date(dateStr);
    return d.toLocaleDateString("es-CL", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  }
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": `Pedido ${order.order_number} \u2014 Admin`, "description": "Detalle del pedido", "data-astro-cid-w77lmpdm": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="admin-detail-page" data-astro-cid-w77lmpdm> <div class="detail-header" data-astro-cid-w77lmpdm> <a href="/admin" class="back-link" data-astro-cid-w77lmpdm> <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-astro-cid-w77lmpdm> <path d="m15 18-6-6 6-6" data-astro-cid-w77lmpdm></path> </svg>
Volver a pedidos
</a> <div class="detail-header-right" data-astro-cid-w77lmpdm> <span class="status-badge"${addAttribute(`--status-color: ${statusColors[order.status] || "#64748b"}`, "style")} data-astro-cid-w77lmpdm> ${statusLabels[order.status] || order.status} </span> <span class="order-number" data-astro-cid-w77lmpdm>${order.order_number}</span> </div> </div> <div class="detail-grid" data-astro-cid-w77lmpdm> <div class="detail-card" data-astro-cid-w77lmpdm> <h3 data-astro-cid-w77lmpdm>Información del Cliente</h3> <div class="info-lines" data-astro-cid-w77lmpdm> <div class="info-line" data-astro-cid-w77lmpdm> <span class="info-label" data-astro-cid-w77lmpdm>Nombre</span> <span class="info-value" data-astro-cid-w77lmpdm>${order.customer_name}</span> </div> <div class="info-line" data-astro-cid-w77lmpdm> <span class="info-label" data-astro-cid-w77lmpdm>Email</span> <span class="info-value" data-astro-cid-w77lmpdm>${order.customer_email}</span> </div> ${order.customer_phone && renderTemplate`<div class="info-line" data-astro-cid-w77lmpdm> <span class="info-label" data-astro-cid-w77lmpdm>Teléfono</span> <span class="info-value" data-astro-cid-w77lmpdm>${order.customer_phone}</span> </div>`} <div class="info-line" data-astro-cid-w77lmpdm> <span class="info-label" data-astro-cid-w77lmpdm>Método de pago</span> <span class="info-value" data-astro-cid-w77lmpdm>${order.payment_method || "\u2014"}</span> </div> <div class="info-line" data-astro-cid-w77lmpdm> <span class="info-label" data-astro-cid-w77lmpdm>Estado del pago</span> <span class="info-value" data-astro-cid-w77lmpdm> <span${addAttribute(`payment-status payment-${order.payment_status}`, "class")} data-astro-cid-w77lmpdm> ${order.payment_status === "paid" ? "Pagado" : order.payment_status === "pending" ? "Pendiente" : order.payment_status === "failed" ? "Fallido" : order.payment_status === "refunded" ? "Reembolsado" : order.payment_status} </span> </span> </div> ${order.payment_id && renderTemplate`<div class="info-line" data-astro-cid-w77lmpdm> <span class="info-label" data-astro-cid-w77lmpdm>ID de pago</span> <span class="info-value mono" data-astro-cid-w77lmpdm>${order.payment_id}</span> </div>`} <div class="info-line" data-astro-cid-w77lmpdm> <span class="info-label" data-astro-cid-w77lmpdm>Fecha</span> <span class="info-value" data-astro-cid-w77lmpdm>${formatDate(order.created_at)}</span> </div> </div> </div> <div class="detail-card" data-astro-cid-w77lmpdm> <h3 data-astro-cid-w77lmpdm>Envío</h3> <div class="info-lines" data-astro-cid-w77lmpdm> <div class="info-line" data-astro-cid-w77lmpdm> <span class="info-label" data-astro-cid-w77lmpdm>Dirección</span> <span class="info-value" data-astro-cid-w77lmpdm>${order.shipping_address}</span> </div> <div class="info-line" data-astro-cid-w77lmpdm> <span class="info-label" data-astro-cid-w77lmpdm>Comuna</span> <span class="info-value" data-astro-cid-w77lmpdm>${order.shipping_commune || "\u2014"}</span> </div> <div class="info-line" data-astro-cid-w77lmpdm> <span class="info-label" data-astro-cid-w77lmpdm>Ciudad</span> <span class="info-value" data-astro-cid-w77lmpdm>${order.shipping_city}</span> </div> <div class="info-line" data-astro-cid-w77lmpdm> <span class="info-label" data-astro-cid-w77lmpdm>Región</span> <span class="info-value" data-astro-cid-w77lmpdm>${order.shipping_region}</span> </div> <div class="info-line" data-astro-cid-w77lmpdm> <span class="info-label" data-astro-cid-w77lmpdm>Costo de envío</span> <span class="info-value" data-astro-cid-w77lmpdm>${order.shipping_cost === 0 ? "Gratis" : formatPrice(order.shipping_cost)}</span> </div> </div> </div> </div> <div class="detail-card items-card" data-astro-cid-w77lmpdm> <h3 data-astro-cid-w77lmpdm>Items del Pedido</h3> <div class="items-table-wrapper" data-astro-cid-w77lmpdm> <table class="items-table" data-astro-cid-w77lmpdm> <thead data-astro-cid-w77lmpdm> <tr data-astro-cid-w77lmpdm> <th data-astro-cid-w77lmpdm>Producto</th> <th data-astro-cid-w77lmpdm>Cantidad</th> <th data-astro-cid-w77lmpdm>Precio Unit.</th> <th data-astro-cid-w77lmpdm>Subtotal</th> <th data-astro-cid-w77lmpdm>Audio</th> </tr> </thead> <tbody data-astro-cid-w77lmpdm> ${order.order_items?.map((item) => {
    const audioMsg = item.audio_message;
    const audioUrl = audioMsg ? audioSignedUrls.get(audioMsg.id) : null;
    return renderTemplate`<tr data-astro-cid-w77lmpdm> <td class="product-cell" data-astro-cid-w77lmpdm> <span class="product-name" data-astro-cid-w77lmpdm>${item.products?.name || "Producto"}</span> </td> <td class="qty-cell" data-astro-cid-w77lmpdm>${item.quantity}</td> <td class="price-cell" data-astro-cid-w77lmpdm>${formatPrice(item.unit_price_clp)}</td> <td class="price-cell" data-astro-cid-w77lmpdm>${formatPrice(item.quantity * item.unit_price_clp)}</td> <td class="audio-cell" data-astro-cid-w77lmpdm> ${audioUrl ? renderTemplate`<audio${addAttribute(audioUrl, "src")} controls class="audio-player" preload="none" data-astro-cid-w77lmpdm></audio>` : audioMsg ? renderTemplate`<span class="audio-error" data-astro-cid-w77lmpdm>Error al cargar audio</span>` : renderTemplate`<span class="no-audio" data-astro-cid-w77lmpdm>—</span>`} </td> </tr>`;
  })} </tbody> </table> </div> <div class="order-totals" data-astro-cid-w77lmpdm> <div class="total-row" data-astro-cid-w77lmpdm> <span data-astro-cid-w77lmpdm>Subtotal</span> <span data-astro-cid-w77lmpdm>${formatPrice(order.subtotal_clp)}</span> </div> <div class="total-row" data-astro-cid-w77lmpdm> <span data-astro-cid-w77lmpdm>Envío</span> <span data-astro-cid-w77lmpdm>${order.shipping_cost === 0 ? "Gratis" : formatPrice(order.shipping_cost)}</span> </div> <div class="total-row total-final" data-astro-cid-w77lmpdm> <span data-astro-cid-w77lmpdm>Total</span> <span data-astro-cid-w77lmpdm>${formatPrice(order.total_clp)}</span> </div> </div> </div> ${order.notes && renderTemplate`<div class="detail-card" data-astro-cid-w77lmpdm> <h3 data-astro-cid-w77lmpdm>Notas del Cliente</h3> <p class="customer-notes" data-astro-cid-w77lmpdm>${order.notes}</p> </div>`} <div class="detail-card" data-astro-cid-w77lmpdm> <h3 data-astro-cid-w77lmpdm>Actualizar Estado</h3> <form id="status-form" class="status-form"${addAttribute(order.id, "data-order-id")} data-astro-cid-w77lmpdm> <div class="form-row" data-astro-cid-w77lmpdm> <select id="status-select" class="status-select" data-astro-cid-w77lmpdm> ${(validTransitions[order.status] || []).map((s) => renderTemplate`<option${addAttribute(s, "value")} data-astro-cid-w77lmpdm>${statusLabels[s] || s}</option>`)} </select> <button type="submit" class="btn btn-primary" id="update-status-btn" data-astro-cid-w77lmpdm>
Actualizar
</button> </div> <p id="update-message" class="update-message" hidden data-astro-cid-w77lmpdm></p> </form> <div class="status-history" data-astro-cid-w77lmpdm> <h4 data-astro-cid-w77lmpdm>Línea de tiempo</h4> <div class="timeline" data-astro-cid-w77lmpdm> <div class="timeline-item current" data-astro-cid-w77lmpdm> <div class="timeline-dot"${addAttribute(`background: ${statusColors[order.status] || "#64748b"}`, "style")} data-astro-cid-w77lmpdm></div> <div class="timeline-content" data-astro-cid-w77lmpdm> <span class="timeline-status" data-astro-cid-w77lmpdm>${statusLabels[order.status] || order.status}</span> <span class="timeline-date" data-astro-cid-w77lmpdm>${formatDate(order.updated_at)}</span> </div> </div> <div class="timeline-item" data-astro-cid-w77lmpdm> <div class="timeline-dot" style="background: #10b981" data-astro-cid-w77lmpdm></div> <div class="timeline-content" data-astro-cid-w77lmpdm> <span class="timeline-status" data-astro-cid-w77lmpdm>Pedido creado</span> <span class="timeline-date" data-astro-cid-w77lmpdm>${formatDate(order.created_at)}</span> </div> </div> </div> </div> </div> </section> ${renderScript($$result2, "/Users/test/Desktop/teddy-bear-shop/src/pages/admin/pedidos/[id].astro?astro&type=script&index=0&lang.ts")}  ` })}`;
}, "/Users/test/Desktop/teddy-bear-shop/src/pages/admin/pedidos/[id].astro", void 0);

const $$file = "/Users/test/Desktop/teddy-bear-shop/src/pages/admin/pedidos/[id].astro";
const $$url = "/admin/pedidos/[id]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$id,
  file: $$file,
  getStaticPaths,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
