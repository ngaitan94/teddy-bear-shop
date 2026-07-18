import { e as createComponent, l as renderComponent, r as renderTemplate, m as maybeRenderHead, g as addAttribute, n as renderScript } from '../chunks/astro/server_CejyzmjX.mjs';
import 'piccolore';
import { $ as $$Layout } from '../chunks/Layout_weKmNM6D.mjs';
import { s as supabase } from '../chunks/supabase_BDtHFrlm.mjs';
export { renderers } from '../renderers.mjs';

const $$Personalizar = createComponent(async ($$result, $$props, $$slots) => {
  const mockProducts = [
    { id: "1", slug: "osito-cafe", name: "Osito Caf\xE9", description: "El cl\xE1sico que nunca falla.", price_clp: 24990, image_url: "" },
    { id: "2", slug: "conejito-blanco", name: "Conejito Blanco", description: "Blanco, esponjoso y adorable.", price_clp: 24990, image_url: "" },
    { id: "3", slug: "perrito-golden", name: "Perrito Golden", description: "La lealtad de un golden.", price_clp: 26990, image_url: "" },
    { id: "4", slug: "gatito-atigrado", name: "Gatito Atigrado", description: "Para amantes de los gatos.", price_clp: 25990, image_url: "" },
    { id: "5", slug: "monito-capuchino", name: "Monito Capuchino", description: "Travieso y adorable.", price_clp: 27990, image_url: "" },
    { id: "6", slug: "panda-bambu", name: "Panda Bamb\xFA", description: "Grande, suave y abrazable.", price_clp: 29990, image_url: "" }
  ];
  const mockPackaging = [
    { id: "p1", slug: "basica", name: "Caja B\xE1sica", description: "Caja de regalo simple con cierre adhesivo", price_clp: 0, image_url: null },
    { id: "p2", slug: "premium", name: "Estuche Premium", description: "Caja con luces LED y tapa decorativa", price_clp: 7990, image_url: null },
    { id: "p3", slug: "termica", name: "Bolsa T\xE9rmica", description: "Protecci\xF3n t\xE9rmica para zonas fr\xEDas", price_clp: 4990, image_url: null }
  ];
  let products = mockProducts;
  let packaging = mockPackaging;
  try {
    const { data: dbProducts } = await supabase.from("products").select("id, name, description, price_clp, image_url, slug").eq("is_active", true);
    if (dbProducts && dbProducts.length > 0) products = dbProducts;
    const { data: dbPackaging } = await supabase.from("packaging_options").select("id, slug, name, description, price_clp, image_url").eq("is_active", true);
    if (dbPackaging && dbPackaging.length > 0) packaging = dbPackaging;
  } catch {
  }
  function formatPrice(price) {
    return `$${(price / 1).toLocaleString("es-CL").replace(/,/g, ".")}`;
  }
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Personaliza tu Peluche con Mensaje de Voz \u2014 Teddy Bear Shop", "description": "Elige tu peluche favorito, graba tu mensaje de voz de hasta 10 segundos y personaliza tu regalo. El regalo que habla por ti. Env\xEDos a todo Chile." }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="py-12 md:py-20 bg-white"> <div class="main-wrapper-new max-w-5xl mx-auto"> <div class="text-center mb-12"> <h1 class="text-3xl md:text-4xl font-bold text-[#1E293B] mb-3">Personaliza tu peluche</h1> <p class="text-lg text-[#64748B]">Elige, graba y regala un momento inolvidable</p> </div> <div id="personalizar-app" class="grid md:grid-cols-2 gap-10"> <!-- Left: Product Selection --> <div class="flex flex-col gap-8"> <div> <h2 class="text-xl font-bold text-[#1E293B] mb-4">1. Elige tu peluche</h2> <div class="grid grid-cols-2 gap-4"> ${products.map((product) => renderTemplate`<label class="product-card peer group cursor-pointer"${addAttribute(JSON.stringify(product), "data-product")}> <input type="radio" name="product"${addAttribute(product.id, "value")} class="hidden"${addAttribute(product === products[0], "checked")}> <div class="bg-[#F1F5F9] rounded-xl p-4 flex items-center justify-center aspect-square mb-3 border-2 border-transparent group-has-[:checked]:border-[#2563EB] group-has-[:checked]:bg-[#2563EB]/5 transition-all"> <svg class="w-20 h-20 text-[#2563EB]/30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"> <circle cx="12" cy="12" r="10"></circle> <circle cx="9" cy="10" r="1.5" fill="currentColor" stroke="none"></circle> <circle cx="15" cy="10" r="1.5" fill="currentColor" stroke="none"></circle> <path d="M8 14c0 0 1.5 3 4 3s4-3 4-3" stroke-width="1.5"></path> </svg> </div> <h3 class="text-sm font-semibold text-[#1E293B] text-center">${product.name}</h3> <p class="text-xs text-[#64748B] text-center">${product.description}</p> <p class="text-sm font-bold text-[#2563EB] text-center mt-1">${formatPrice(product.price_clp)}</p> </label>`)} </div> </div> <div> <h2 class="text-xl font-bold text-[#1E293B] mb-4">2. Elige tu packaging</h2> <div class="flex flex-col gap-3"> ${packaging.map((option) => renderTemplate`<label class="flex items-center gap-4 p-4 border-2 border-[#E2E8F0] rounded-xl cursor-pointer transition-all has-[:checked]:border-[#F97316] has-[:checked]:bg-[#F97316]/5"> <input type="radio" name="packaging"${addAttribute(option.id, "value")}${addAttribute(option.price_clp === 0, "checked")}> <div class="flex-1"> <p class="font-medium text-[#1E293B] text-sm">${option.name}</p> <p class="text-[#64748B] text-xs">${option.description}</p> </div> <p class="text-[#F97316] font-semibold text-sm whitespace-nowrap"> ${option.price_clp === 0 ? "Incluido" : formatPrice(option.price_clp)} </p> </label>`)} </div> </div> </div> <!-- Right: Voice Recorder + Cart --> <div class="flex flex-col gap-8"> <div> <h2 class="text-xl font-bold text-[#1E293B] mb-4">3. Graba tu mensaje</h2> <p class="text-sm text-[#64748B] mb-6">Máximo 10 segundos. Puedes regrabar hasta que quede perfecto.</p> <div id="voice-recorder-mount"> <div class="flex flex-col items-center justify-center p-12 bg-[#F8FAFC] rounded-2xl border-2 border-dashed border-[#E2E8F0] text-center"> <svg class="w-12 h-12 text-[#2563EB]/40 mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"> <path d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"></path> </svg> <p class="text-sm text-[#64748B]">Cargando grabador de voz...</p> </div> </div> </div> <div id="add-to-cart-section" class="flex flex-col gap-4 pt-4 border-t border-[#E2E8F0]"> <button id="add-to-cart-btn" class="w-full bg-[#F97316] hover:bg-[#EA580C] text-white font-semibold px-8 py-4 rounded-xl transition-all text-lg disabled:opacity-50 disabled:cursor-not-allowed" disabled>
Agregar al carrito
</button> <a href="/carrito" class="w-full text-center text-[#2563EB] font-semibold py-3 hover:underline">
Ver carrito →
</a> </div> </div> </div> </div> </section> ${renderScript($$result2, "/Users/test/Desktop/teddy-bear-shop/src/pages/personalizar.astro?astro&type=script&index=0&lang.ts")} ` })}`;
}, "/Users/test/Desktop/teddy-bear-shop/src/pages/personalizar.astro", void 0);

const $$file = "/Users/test/Desktop/teddy-bear-shop/src/pages/personalizar.astro";
const $$url = "/personalizar";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Personalizar,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
