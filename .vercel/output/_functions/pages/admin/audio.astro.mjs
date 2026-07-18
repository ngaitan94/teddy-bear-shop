import { e as createComponent, l as renderComponent, r as renderTemplate, m as maybeRenderHead, g as addAttribute, n as renderScript } from '../../chunks/astro/server_CejyzmjX.mjs';
import 'piccolore';
import { $ as $$AdminLayout } from '../../chunks/AdminLayout_CTsiqorM.mjs';
import { s as supabase } from '../../chunks/supabase_BDtHFrlm.mjs';
/* empty css                                    */
export { renderers } from '../../renderers.mjs';

const $$Audio = createComponent(async ($$result, $$props, $$slots) => {
  const { data: audioMessages } = await supabase.from("audio_messages").select(`
    *,
    order_item:order_items (
      id,
      quantity,
      unit_price_clp,
      product:products (name, slug),
      variant:product_variants (name),
      packaging:packaging_options (name),
      order:orders (id, order_number, customer_name, customer_email, created_at)
    )
  `).order("created_at", { ascending: false });
  async function getSignedUrl(storagePath) {
    const { data } = await supabase.storage.from("audio_messages").createSignedUrl(storagePath, 3600);
    return data?.signedUrl || "";
  }
  const audioMessagesWithUrls = await Promise.all(
    (audioMessages || []).map(async (audio) => ({
      ...audio,
      signedUrl: await getSignedUrl(audio.storage_path)
    }))
  );
  function formatDate(dateStr) {
    return new Date(dateStr).toLocaleString("es-CL", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  }
  function formatDuration(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  }
  return renderTemplate`${renderComponent($$result, "AdminLayout", $$AdminLayout, { "title": "Mensajes de voz \u2014 Admin", "description": "Escuchar mensajes de voz de los pedidos", "data-astro-cid-qhqgpcp5": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="admin-page" data-astro-cid-qhqgpcp5> <header class="page-header" data-astro-cid-qhqgpcp5> <div data-astro-cid-qhqgpcp5> <h1 class="page-title" data-astro-cid-qhqgpcp5>Mensajes de voz</h1> <p class="page-subtitle" data-astro-cid-qhqgpcp5>Escucha los mensajes de voz personalizados de los pedidos</p> </div> </header> ${audioMessagesWithUrls && audioMessagesWithUrls.length > 0 ? renderTemplate`<div class="audio-grid" data-astro-cid-qhqgpcp5> ${audioMessagesWithUrls.map((audio) => {
    const order = audio.order_item?.order;
    const product = audio.order_item?.product;
    const variant = audio.order_item?.variant;
    const packaging = audio.order_item?.packaging;
    const audioUrl = audio.signedUrl || "";
    return renderTemplate`<article class="audio-card" data-astro-cid-qhqgpcp5> <header class="audio-card-header" data-astro-cid-qhqgpcp5> <div class="order-info" data-astro-cid-qhqgpcp5> <a${addAttribute(`/pedido/${order?.order_number}`, "href")} target="_blank" rel="noopener noreferrer" class="order-link" data-astro-cid-qhqgpcp5>
Pedido ${order?.order_number} </a> <span class="order-date" data-astro-cid-qhqgpcp5>${order && formatDate(order.created_at)}</span> </div> ${audioUrl && renderTemplate`<a${addAttribute(`/admin/orders/${order?.id}`, "href")} class="btn-view-order" target="_blank" rel="noopener noreferrer" data-astro-cid-qhqgpcp5>
Ver pedido
</a>`} </header> <div class="audio-card-body" data-astro-cid-qhqgpcp5> <div class="product-info" data-astro-cid-qhqgpcp5> <h3 class="product-name" data-astro-cid-qhqgpcp5>${product?.name || "Producto"}</h3> <div class="product-details" data-astro-cid-qhqgpcp5> ${variant && renderTemplate`<span class="detail" data-astro-cid-qhqgpcp5>${variant.name}</span>`} ${packaging && renderTemplate`<span class="detail" data-astro-cid-qhqgpcp5>${packaging.name}</span>`} <span class="detail qty" data-astro-cid-qhqgpcp5>Cantidad: ${audio.order_item?.quantity || 1}</span> </div> </div> <div class="customer-info" data-astro-cid-qhqgpcp5> <span class="customer-label" data-astro-cid-qhqgpcp5>Cliente:</span> <span class="customer-name" data-astro-cid-qhqgpcp5>${order?.customer_name}</span> <span class="customer-email" data-astro-cid-qhqgpcp5>${order?.customer_email}</span> </div> <div class="audio-player-section" data-astro-cid-qhqgpcp5> ${audioUrl ? renderTemplate`<div class="audio-player-wrapper" data-astro-cid-qhqgpcp5> <audio${addAttribute(`audio-${audio.id}`, "id")}${addAttribute(audioUrl, "src")} controls preload="metadata" class="audio-player" data-astro-cid-qhqgpcp5>
Tu navegador no soporta el elemento de audio.
</audio> <div class="audio-meta" data-astro-cid-qhqgpcp5> <span class="audio-duration"${addAttribute(audio.duration_seconds, "data-duration")} data-astro-cid-qhqgpcp5> ${formatDuration(audio.duration_seconds || 0)} </span> <span class="audio-size" data-astro-cid-qhqgpcp5> ${(audio.file_size_bytes / 1024).toFixed(1)} KB
</span> </div> </div>` : renderTemplate`<div class="audio-unavailable" data-astro-cid-qhqgpcp5> <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="1.5" aria-hidden="true" data-astro-cid-qhqgpcp5> <circle cx="12" cy="12" r="10" data-astro-cid-qhqgpcp5></circle> <line x1="15" y1="9" x2="9" y2="15" data-astro-cid-qhqgpcp5></line> <line x1="9" y1="9" x2="15" y2="15" data-astro-cid-qhqgpcp5></line> </svg> <p data-astro-cid-qhqgpcp5>Audio no disponible</p> </div>`} </div> </div> <footer class="audio-card-footer" data-astro-cid-qhqgpcp5> <span class="audio-id" data-astro-cid-qhqgpcp5>ID: ${audio.id.slice(0, 8)}...</span> <span class="audio-created" data-astro-cid-qhqgpcp5>Subido: ${formatDate(audio.created_at)}</span> </footer> </article>`;
  })} </div>` : renderTemplate`<div class="empty-state" data-astro-cid-qhqgpcp5> <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" stroke-width="1.5" aria-hidden="true" data-astro-cid-qhqgpcp5> <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" data-astro-cid-qhqgpcp5></path> <path d="M19 10v2a7 7 0 0 1-14 0v-2" data-astro-cid-qhqgpcp5></path> <line x1="12" y1="19" x2="12" y2="22" data-astro-cid-qhqgpcp5></line> </svg> <h2 data-astro-cid-qhqgpcp5>No hay mensajes de voz</h2> <p data-astro-cid-qhqgpcp5>Cuando los clientes graben mensajes, aparecerán aquí.</p> </div>`} </div> ${renderScript($$result2, "/Users/test/Desktop/teddy-bear-shop/src/pages/admin/audio.astro?astro&type=script&index=0&lang.ts")}  ` })}`;
}, "/Users/test/Desktop/teddy-bear-shop/src/pages/admin/audio.astro", void 0);

const $$file = "/Users/test/Desktop/teddy-bear-shop/src/pages/admin/audio.astro";
const $$url = "/admin/audio";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Audio,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
