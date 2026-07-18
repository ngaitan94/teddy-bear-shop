import { e as createComponent, m as maybeRenderHead, l as renderComponent, n as renderScript, r as renderTemplate, g as addAttribute, h as createAstro, o as renderHead, k as renderSlot } from './astro/server_CejyzmjX.mjs';
import 'piccolore';
import { d as $$Brand, $ as $$Footer, a as $$Copyright, b as $$ToastNotification, c as $$ModalBox } from './ModalBox_DoctJwy2.mjs';
/* empty css                         */
import 'clsx';
import { jsx, jsxs } from 'react/jsx-runtime';
import { createContext, useState, useEffect, useContext } from 'react';
/* empty css                         */

const $$Header = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<header class="header" data-astro-cid-3ef6ksr2> <div class="topbar" data-astro-cid-3ef6ksr2> <div class="main-wrapper flex-row flex-align-center" data-astro-cid-3ef6ksr2> <div class="contact" data-astro-cid-3ef6ksr2> <a href="mailto:hola@teddybears.cl" data-astro-cid-3ef6ksr2> <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-3ef6ksr2> <path d="M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10z" data-astro-cid-3ef6ksr2></path> <path d="M3 7l9 6l9 -6" data-astro-cid-3ef6ksr2></path> </svg>
hola@teddybears.cl
</a> <a href="https://wa.me/56912345678" data-astro-cid-3ef6ksr2> <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-3ef6ksr2> <path d="M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9" data-astro-cid-3ef6ksr2></path> <path d="M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1" data-astro-cid-3ef6ksr2></path> </svg>
+56 9 1234 5678
</a> </div> <div class="social flex-row" data-astro-cid-3ef6ksr2> <h3 class="title" data-astro-cid-3ef6ksr2>Síguenos:</h3> <a href="https://instagram.com/teddybears.cl" aria-label="Instagram" data-astro-cid-3ef6ksr2> <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-3ef6ksr2> <path d="M4 4m0 4a4 4 0 0 1 4 -4h8a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4h-8a4 4 0 0 1 -4 -4z" data-astro-cid-3ef6ksr2></path> <path d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" data-astro-cid-3ef6ksr2></path> <path d="M16.5 7.5l0 .01" data-astro-cid-3ef6ksr2></path> </svg> </a> <a href="https://tiktok.com/@teddybears.cl" aria-label="TikTok" data-astro-cid-3ef6ksr2> <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-3ef6ksr2> <path d="M21 7.917v4.034a9.948 9.948 0 0 1 -5 -1.951v4.5a6.5 6.5 0 1 1 -8 -6.326v4.326a2.5 2.5 0 1 0 4 2v-11.5h4.083a6.005 6.005 0 0 0 4.917 4.917z" data-astro-cid-3ef6ksr2></path> </svg> </a> </div> </div> </div> <nav class="navbar" data-astro-cid-3ef6ksr2> <div class="wrapper main-wrapper" data-astro-cid-3ef6ksr2> ${renderComponent($$result, "Brand", $$Brand, { "src": "/logo.svg", "href": "/", "alt": "Teddy Bear Shop", "data-astro-cid-3ef6ksr2": true })} <ul class="list" data-astro-cid-3ef6ksr2> <li class="item" data-astro-cid-3ef6ksr2> <a href="/" class="link" data-astro-cid-3ef6ksr2>Inicio</a> </li> <li class="item" data-astro-cid-3ef6ksr2> <a href="/peluches" class="link" data-astro-cid-3ef6ksr2>Peluches</a> </li> <li class="item" data-astro-cid-3ef6ksr2> <a href="/como-funciona" class="link" data-astro-cid-3ef6ksr2>Cómo Funciona</a> </li> <li class="item" data-astro-cid-3ef6ksr2> <a href="/personalizar" class="link" data-astro-cid-3ef6ksr2>Personalizar</a> </li> <li class="item" data-astro-cid-3ef6ksr2> <a href="/contacto" class="link" data-astro-cid-3ef6ksr2>Contacto</a> </li> <li class="item" data-astro-cid-3ef6ksr2> <a href="/carrito" class="link cart-link" id="header-cart-link" data-astro-cid-3ef6ksr2> <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-3ef6ksr2> <path d="M6 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" data-astro-cid-3ef6ksr2></path> <path d="M17 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" data-astro-cid-3ef6ksr2></path> <path d="M17 17h-11v-14h-2" data-astro-cid-3ef6ksr2></path> <path d="M6 5l14 1l-1 7h-13" data-astro-cid-3ef6ksr2></path> </svg> <span class="cart-text" data-astro-cid-3ef6ksr2>Carrito</span> <span class="cart-count" id="header-cart-count" aria-live="polite" aria-label="Productos en el carrito" data-astro-cid-3ef6ksr2>0</span> </a> </li> </ul> <div class="switch" data-astro-cid-3ef6ksr2> <button class="active" id="open-menu-button" aria-label="Abrir menú" data-astro-cid-3ef6ksr2> <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-3ef6ksr2> <path d="M4 6h16" data-astro-cid-3ef6ksr2></path> <path d="M7 12h13" data-astro-cid-3ef6ksr2></path> <path d="M10 18h10" data-astro-cid-3ef6ksr2></path> </svg> </button> <button id="close-menu-button" aria-label="Cerrar menú" data-astro-cid-3ef6ksr2> <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-3ef6ksr2> <path d="M18 6l-12 12" data-astro-cid-3ef6ksr2></path> <path d="M6 6l12 12" data-astro-cid-3ef6ksr2></path> </svg> </button> </div> </div> </nav> </header>  ${renderScript($$result, "/Users/test/Desktop/teddy-bear-shop/src/components/Header.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/test/Desktop/teddy-bear-shop/src/components/Header.astro", void 0);

const $$Astro$1 = createAstro();
const $$WhatsappButton = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$WhatsappButton;
  const { phone = "56999999999" } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<div class="whatsapp-button" data-astro-cid-viyaqlii> <a${addAttribute(`https://wa.me/${phone}`, "href")} target="_blank" data-astro-cid-viyaqlii> <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-viyaqlii> <path d="M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9" data-astro-cid-viyaqlii></path> <path d="M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1" data-astro-cid-viyaqlii></path> </svg> </a> </div>  ${renderScript($$result, "/Users/test/Desktop/teddy-bear-shop/src/components/WhatsappButton.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/test/Desktop/teddy-bear-shop/src/components/WhatsappButton.astro", void 0);

const $$Socialbar = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<aside class="socialbar" data-astro-cid-qzhlhlxf> <ul data-astro-cid-qzhlhlxf> <li data-astro-cid-qzhlhlxf> <a href="" data-astro-cid-qzhlhlxf> <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-qzhlhlxf> <path d="M4 4m0 4a4 4 0 0 1 4 -4h8a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4h-8a4 4 0 0 1 -4 -4z" data-astro-cid-qzhlhlxf></path> <path d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" data-astro-cid-qzhlhlxf></path> <path d="M16.5 7.5l0 .01" data-astro-cid-qzhlhlxf></path> </svg> </a> </li> <li data-astro-cid-qzhlhlxf> <a href="" data-astro-cid-qzhlhlxf> <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-qzhlhlxf> <path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z" data-astro-cid-qzhlhlxf></path> <path d="M8 11l0 5" data-astro-cid-qzhlhlxf></path> <path d="M8 8l0 .01" data-astro-cid-qzhlhlxf></path> <path d="M12 16l0 -5" data-astro-cid-qzhlhlxf></path> <path d="M16 16v-3a2 2 0 0 0 -4 0" data-astro-cid-qzhlhlxf></path> </svg> </a> </li> </ul> </aside>  ${renderScript($$result, "/Users/test/Desktop/teddy-bear-shop/src/components/Socialbar.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/test/Desktop/teddy-bear-shop/src/components/Socialbar.astro", void 0);

const $$Loader = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${maybeRenderHead()}<div class="loader" data-astro-cid-4qws3apc> <div class="spinner" data-astro-cid-4qws3apc> <svg fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" data-astro-cid-4qws3apc><rect x="1" y="4" width="6" height="14" opacity="1" data-astro-cid-4qws3apc><animate id="spinner_rQ7m" begin="0;spinner_2dMV.end-0.25s" attributeName="opacity" dur="0.75s" values="1;.2" fill="freeze" data-astro-cid-4qws3apc></animate></rect><rect x="9" y="4" width="6" height="14" opacity=".4" data-astro-cid-4qws3apc><animate begin="spinner_rQ7m.begin+0.15s" attributeName="opacity" dur="0.75s" values="1;.2" fill="freeze" data-astro-cid-4qws3apc></animate></rect><rect x="17" y="4" width="6" height="14" opacity=".3" data-astro-cid-4qws3apc><animate id="spinner_2dMV" begin="spinner_rQ7m.begin+0.3s" attributeName="opacity" dur="0.75s" values="1;.2" fill="freeze" data-astro-cid-4qws3apc></animate></rect></svg>
Cargando
</div> </div>  ${renderScript($$result, "/Users/test/Desktop/teddy-bear-shop/src/components/Loader.astro?astro&type=script&index=0&lang.ts")}`;
}, "/Users/test/Desktop/teddy-bear-shop/src/components/Loader.astro", void 0);

const CartContext = createContext(void 0);
const STORAGE_KEY = "teddy-bear-cart";
function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        try {
          return JSON.parse(stored);
        } catch {
          return [];
        }
      }
    }
    return [];
  });
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);
  const addItem = (item) => {
    const newItem = {
      ...item,
      id: `${item.productId}-${item.variantId || "default"}-${item.packagingId}-${Date.now()}`
    };
    setItems((prev) => [...prev, newItem]);
  };
  const removeItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };
  const updateQuantity = (id, quantity) => {
    if (quantity < 1) {
      removeItem(id);
      return;
    }
    setItems(
      (prev) => prev.map((item) => item.id === id ? { ...item, quantity } : item)
    );
  };
  const updateAudio = (id, audioUrl, duration) => {
    setItems(
      (prev) => prev.map(
        (item) => item.id === id ? { ...item, audioUrl, audioDuration: duration } : item
      )
    );
  };
  const clearCart = () => {
    setItems([]);
  };
  const subtotal = items.reduce(
    (sum, item) => sum + (item.variantPrice + item.packagingPrice) * item.quantity,
    0
  );
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  return /* @__PURE__ */ jsx(
    CartContext.Provider,
    {
      value: {
        items,
        addItem,
        removeItem,
        updateQuantity,
        updateAudio,
        clearCart,
        subtotal,
        totalItems
      },
      children
    }
  );
}
function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    return {
      items: [],
      addItem: () => {
      },
      removeItem: () => {
      },
      updateQuantity: () => {
      },
      updateAudio: () => {
      },
      clearCart: () => {
      },
      subtotal: 0,
      totalItems: 0
    };
  }
  return context;
}
function formatPriceCLP(price) {
  return `$${price.toLocaleString("es-CL")}`;
}

const CartDrawerContext = createContext(void 0);
function CartDrawerProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);
  const toggleCart = () => setIsOpen((prev) => !prev);
  return /* @__PURE__ */ jsx(CartDrawerContext.Provider, { value: { isOpen, openCart, closeCart, toggleCart }, children });
}
function useCartDrawer() {
  const context = useContext(CartDrawerContext);
  if (!context) {
    return {
      isOpen: false,
      openCart: () => {
      },
      closeCart: () => {
      },
      toggleCart: () => {
      }
    };
  }
  return context;
}

function Providers({ children }) {
  return /* @__PURE__ */ jsx(CartProvider, { children: /* @__PURE__ */ jsx(CartDrawerProvider, { children }) });
}

function CartDrawer() {
  const { isOpen, closeCart, openCart } = useCartDrawer();
  const { items, removeItem, updateQuantity, subtotal, totalItems, clearCart } = useCart();
  useEffect(() => {
    const handleCartOpen = () => openCart();
    window.addEventListener("cart:open", handleCartOpen);
    return () => window.removeEventListener("cart:open", handleCartOpen);
  }, [openCart]);
  if (!isOpen) return null;
  const shippingCost = subtotal >= 5e4 ? 0 : 4990;
  const total = subtotal + shippingCost;
  return /* @__PURE__ */ jsx("div", { className: "cart-drawer-overlay", onClick: closeCart, "aria-hidden": "true", children: /* @__PURE__ */ jsxs("aside", { className: "cart-drawer", onClick: (e) => e.stopPropagation(), role: "dialog", "aria-label": "Carrito de compras", children: [
    /* @__PURE__ */ jsxs("div", { className: "cart-drawer-header", children: [
      /* @__PURE__ */ jsxs("h2", { className: "cart-drawer-title", children: [
        "Tu carrito (",
        totalItems,
        ")"
      ] }),
      /* @__PURE__ */ jsx("button", { className: "cart-drawer-close", onClick: closeCart, "aria-label": "Cerrar carrito", children: /* @__PURE__ */ jsxs("svg", { width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
        /* @__PURE__ */ jsx("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
        /* @__PURE__ */ jsx("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
      ] }) })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "cart-drawer-content", children: items.length === 0 ? /* @__PURE__ */ jsxs("div", { className: "cart-empty", children: [
      /* @__PURE__ */ jsxs("svg", { className: "cart-empty-icon", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", "aria-hidden": "true", children: [
        /* @__PURE__ */ jsx("path", { d: "M16.5 9.4l-9-5.19M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" }),
        /* @__PURE__ */ jsx("polyline", { points: "3.27 6.96 12 12.01 20.73 6.96" }),
        /* @__PURE__ */ jsx("line", { x1: "12", y1: "22.08", x2: "12", y2: "12" })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "cart-empty-text", children: "Tu carrito está vacío" }),
      /* @__PURE__ */ jsx("p", { className: "cart-empty-hint", children: "Agrega peluches para empezar" })
    ] }) : /* @__PURE__ */ jsx("ul", { className: "cart-items", role: "list", children: items.map((item) => /* @__PURE__ */ jsxs("li", { className: "cart-item", children: [
      /* @__PURE__ */ jsx("div", { className: "cart-item-image", children: /* @__PURE__ */ jsxs("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1", "aria-hidden": "true", children: [
        /* @__PURE__ */ jsx("circle", { cx: "12", cy: "12", r: "10" }),
        /* @__PURE__ */ jsx("circle", { cx: "9", cy: "10", r: "1.5", fill: "currentColor", stroke: "none" }),
        /* @__PURE__ */ jsx("circle", { cx: "15", cy: "10", r: "1.5", fill: "currentColor", stroke: "none" }),
        /* @__PURE__ */ jsx("path", { d: "M8 14c0 0 1.5 3 4 3s4-3 4-3", strokeWidth: "1.5" })
      ] }) }),
      /* @__PURE__ */ jsxs("div", { className: "cart-item-details", children: [
        /* @__PURE__ */ jsx("h3", { className: "cart-item-name", children: item.productName }),
        /* @__PURE__ */ jsx("p", { className: "cart-item-variant", children: item.variantName }),
        /* @__PURE__ */ jsx("p", { className: "cart-item-packaging", children: item.packagingName }),
        item.audioUrl && /* @__PURE__ */ jsxs("span", { className: "cart-item-audio-badge", children: [
          /* @__PURE__ */ jsx("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: /* @__PURE__ */ jsx("path", { d: "M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" }) }),
          "Mensaje grabado"
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "cart-item-controls", children: [
          /* @__PURE__ */ jsxs("div", { className: "quantity-selector", children: [
            /* @__PURE__ */ jsx(
              "button",
              {
                onClick: () => updateQuantity(item.id, item.quantity - 1),
                "aria-label": "Disminuir cantidad",
                disabled: item.quantity <= 1,
                children: /* @__PURE__ */ jsx("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: /* @__PURE__ */ jsx("line", { x1: "5", y1: "12", x2: "19", y2: "12" }) })
              }
            ),
            /* @__PURE__ */ jsx("span", { className: "quantity-value", children: item.quantity }),
            /* @__PURE__ */ jsx(
              "button",
              {
                onClick: () => updateQuantity(item.id, item.quantity + 1),
                "aria-label": "Aumentar cantidad",
                children: /* @__PURE__ */ jsxs("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
                  /* @__PURE__ */ jsx("line", { x1: "12", y1: "5", x2: "12", y2: "19" }),
                  /* @__PURE__ */ jsx("line", { x1: "5", y1: "12", x2: "19", y2: "12" })
                ] })
              }
            )
          ] }),
          /* @__PURE__ */ jsx(
            "button",
            {
              className: "cart-item-remove",
              onClick: () => removeItem(item.id),
              "aria-label": `Eliminar ${item.productName}`,
              children: /* @__PURE__ */ jsxs("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", children: [
                /* @__PURE__ */ jsx("polyline", { points: "3 6 5 6 21 6" }),
                /* @__PURE__ */ jsx("path", { d: "M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" })
              ] })
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "cart-item-price", children: formatPriceCLP((item.variantPrice + item.packagingPrice) * item.quantity) })
    ] }, item.id)) }) }),
    items.length > 0 && /* @__PURE__ */ jsxs("div", { className: "cart-drawer-footer", children: [
      /* @__PURE__ */ jsxs("div", { className: "cart-summary", children: [
        /* @__PURE__ */ jsxs("div", { className: "summary-row", children: [
          /* @__PURE__ */ jsxs("span", { children: [
            "Subtotal (",
            totalItems,
            " items)"
          ] }),
          /* @__PURE__ */ jsx("span", { children: formatPriceCLP(subtotal) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "summary-row", children: [
          /* @__PURE__ */ jsx("span", { children: "Envío" }),
          /* @__PURE__ */ jsx("span", { children: shippingCost === 0 ? "Gratis" : formatPriceCLP(shippingCost) })
        ] }),
        shippingCost > 0 && /* @__PURE__ */ jsx("p", { className: "shipping-hint", children: "Envío gratis en compras sobre $50.000" }),
        /* @__PURE__ */ jsxs("div", { className: "summary-row summary-total", children: [
          /* @__PURE__ */ jsx("span", { children: "Total" }),
          /* @__PURE__ */ jsx("span", { children: formatPriceCLP(total) })
        ] })
      ] }),
      /* @__PURE__ */ jsx(
        "button",
        {
          className: "cart-checkout-btn",
          onClick: () => {
            closeCart();
            window.location.href = "/checkout";
          },
          children: "Ir a pagar"
        }
      ),
      /* @__PURE__ */ jsx(
        "button",
        {
          className: "cart-clear-btn",
          onClick: clearCart,
          children: "Vaciar carrito"
        }
      )
    ] })
  ] }) });
}

const $$Astro = createAstro();
const $$Layout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Layout;
  const { title = "Teddy Bear Shop", description } = Astro2.props;
  return renderTemplate`<html lang="es"> <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width"><link rel="icon" type="image/svg+xml" href="/favicon.svg"><meta name="description"${addAttribute(description, "content")}><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@300;400;500;600;700&family=Rubik:wght@300;400;500;600;700&display=swap" rel="stylesheet"><title>${title}</title>${renderHead()}</head> <body> ${renderComponent($$result, "Loader", $$Loader, {})} ${renderComponent($$result, "Providers", Providers, { "client:visible": true, "client:component-hydration": "visible", "client:component-path": "@/components/Providers", "client:component-export": "default" }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "Header", $$Header, {})} ${renderSlot($$result2, $$slots["default"])} ${renderComponent($$result2, "Footer", $$Footer, {})} ${renderComponent($$result2, "Copyright", $$Copyright, {})} ${renderComponent($$result2, "ToastNotification", $$ToastNotification, {})} ${renderComponent($$result2, "ModalBox", $$ModalBox, {})} ${renderComponent($$result2, "Socialbar", $$Socialbar, {})} ${renderComponent($$result2, "WhatsappButton", $$WhatsappButton, {})} ${renderComponent($$result2, "CartDrawer", CartDrawer, {})} ` })} ${renderScript($$result, "/Users/test/Desktop/teddy-bear-shop/src/layouts/Layout.astro?astro&type=script&index=0&lang.ts")} </body> </html> `;
}, "/Users/test/Desktop/teddy-bear-shop/src/layouts/Layout.astro", void 0);

export { $$Layout as $ };
