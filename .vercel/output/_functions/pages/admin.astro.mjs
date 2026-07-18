import { e as createComponent, l as renderComponent, r as renderTemplate, m as maybeRenderHead, g as addAttribute, n as renderScript } from '../chunks/astro/server_CejyzmjX.mjs';
import 'piccolore';
import { $ as $$AdminLayout } from '../chunks/AdminLayout_CTsiqorM.mjs';
import { s as supabase } from '../chunks/supabase_BDtHFrlm.mjs';
/* empty css                                 */
export { renderers } from '../renderers.mjs';

const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const { data: orders, error } = await supabase.from("orders").select("*, order_items(count)").order("created_at", { ascending: false });
  if (error) {
    console.error("Error fetching orders:", error);
  }
  const orderList = orders || [];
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
  function formatPrice(price) {
    return "$" + price.toLocaleString("es-CL");
  }
  function formatDate(dateStr) {
    const d = new Date(dateStr);
    return d.toLocaleDateString("es-CL", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  }
  return renderTemplate`${renderComponent($$result, "AdminLayout", $$AdminLayout, { "title": "Admin \u2014 Teddy Bear Shop", "description": "Panel de administraci\xF3n", "data-astro-cid-u2h3djql": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="admin-page" data-astro-cid-u2h3djql> <div class="admin-header" data-astro-cid-u2h3djql> <div data-astro-cid-u2h3djql> <h1 data-astro-cid-u2h3djql>Pedidos</h1> <p class="admin-subtitle" data-astro-cid-u2h3djql>${orderList.length} pedido${orderList.length !== 1 ? "s" : ""}</p> </div> <a href="/admin/logout" class="logout-link" id="logout-btn" data-astro-cid-u2h3djql>Cerrar sesión</a> </div> <div class="search-bar" data-astro-cid-u2h3djql> <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="2" data-astro-cid-u2h3djql> <circle cx="11" cy="11" r="8" data-astro-cid-u2h3djql></circle> <path d="m21 21-4.35-4.35" data-astro-cid-u2h3djql></path> </svg> <input type="text" id="search-input" placeholder="Buscar por número de pedido, cliente o email..." class="search-input" data-astro-cid-u2h3djql> </div> ${orderList.length === 0 ? renderTemplate`<div class="empty-state" data-astro-cid-u2h3djql> <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="1.5" data-astro-cid-u2h3djql> <rect x="3" y="11" width="18" height="11" rx="2" ry="2" data-astro-cid-u2h3djql></rect> <path d="M7 11V7a5 5 0 0 1 10 0v4" data-astro-cid-u2h3djql></path> </svg> <h2 data-astro-cid-u2h3djql>No hay pedidos aún</h2> <p data-astro-cid-u2h3djql>Los pedidos aparecerán aquí cuando los clientes realicen compras.</p> </div>` : renderTemplate`<div class="table-wrapper" data-astro-cid-u2h3djql> <table class="orders-table" id="orders-table" data-astro-cid-u2h3djql> <thead data-astro-cid-u2h3djql> <tr data-astro-cid-u2h3djql> <th data-astro-cid-u2h3djql>N° Pedido</th> <th data-astro-cid-u2h3djql>Cliente</th> <th data-astro-cid-u2h3djql>Email</th> <th data-astro-cid-u2h3djql>Total</th> <th data-astro-cid-u2h3djql>Items</th> <th data-astro-cid-u2h3djql>Estado</th> <th data-astro-cid-u2h3djql>Pago</th> <th data-astro-cid-u2h3djql>Fecha</th> </tr> </thead> <tbody data-astro-cid-u2h3djql> ${orderList.map((order) => renderTemplate`<tr class="order-row"${addAttribute(`${order.order_number} ${order.customer_name} ${order.customer_email}`.toLowerCase(), "data-search")} data-astro-cid-u2h3djql> <td data-astro-cid-u2h3djql> <a${addAttribute(`/admin/pedidos/${order.id}`, "href")} class="order-link" data-astro-cid-u2h3djql> ${order.order_number} </a> </td> <td class="cell-name" data-astro-cid-u2h3djql>${order.customer_name}</td> <td class="cell-email" data-astro-cid-u2h3djql>${order.customer_email}</td> <td class="cell-price" data-astro-cid-u2h3djql>${formatPrice(order.total_clp)}</td> <td class="cell-qty" data-astro-cid-u2h3djql>${order.order_items?.[0]?.count ?? 0}</td> <td data-astro-cid-u2h3djql> <span class="status-badge"${addAttribute(`--status-color: ${statusColors[order.status] || "#64748b"}`, "style")} data-astro-cid-u2h3djql> ${statusLabels[order.status] || order.status} </span> </td> <td data-astro-cid-u2h3djql> <span${addAttribute(`payment-status payment-${order.payment_status}`, "class")} data-astro-cid-u2h3djql> ${order.payment_status === "paid" ? "Pagado" : order.payment_status === "pending" ? "Pendiente" : order.payment_status === "failed" ? "Fallido" : order.payment_status === "refunded" ? "Reembolsado" : order.payment_status} </span> </td> <td class="cell-date" data-astro-cid-u2h3djql>${formatDate(order.created_at)}</td> </tr>`)} </tbody> </table> </div>`} <div class="empty-search" id="empty-search" hidden data-astro-cid-u2h3djql> <p data-astro-cid-u2h3djql>No se encontraron pedidos con ese criterio de búsqueda.</p> </div> </section> ${renderScript($$result2, "/Users/test/Desktop/teddy-bear-shop/src/pages/admin/index.astro?astro&type=script&index=0&lang.ts")}  ` })}`;
}, "/Users/test/Desktop/teddy-bear-shop/src/pages/admin/index.astro", void 0);

const $$file = "/Users/test/Desktop/teddy-bear-shop/src/pages/admin/index.astro";
const $$url = "/admin";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
