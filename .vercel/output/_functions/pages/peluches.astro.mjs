import { e as createComponent, l as renderComponent, r as renderTemplate, m as maybeRenderHead, g as addAttribute } from '../chunks/astro/server_CejyzmjX.mjs';
import 'piccolore';
import { $ as $$Layout } from '../chunks/Layout_weKmNM6D.mjs';
import { s as supabase } from '../chunks/supabase_BDtHFrlm.mjs';
export { renderers } from '../renderers.mjs';

const $$Peluches = createComponent(async ($$result, $$props, $$slots) => {
  const mockProducts = [
    { id: "1", slug: "osito-cafe", name: "Osito Caf\xE9", description: "El cl\xE1sico que nunca falla. Su pelaje caf\xE9 suave y mirada tierna lo hacen el favorito de todos.", price_clp: 24990, image_url: "" },
    { id: "2", slug: "conejito-blanco", name: "Conejito Blanco", description: "Blanco, esponjoso y con una carita que derrite corazones. Ideal para alguien dulce y especial.", price_clp: 24990, image_url: "" },
    { id: "3", slug: "perrito-golden", name: "Perrito Golden", description: "La lealtad de un golden retriever en un peluche. Para ese amigo o pareja que siempre est\xE1 ah\xED.", price_clp: 26990, image_url: "" },
    { id: "4", slug: "gatito-atigrado", name: "Gatito Atigrado", description: "Con sus rayitas y cara de independiente. Para los verdaderos amantes de los gatos.", price_clp: 25990, image_url: "" },
    { id: "5", slug: "monito-capuchino", name: "Monito Capuchino", description: "Travieso, curioso y lleno de energ\xEDa. Para esa persona que siempre te saca una sonrisa.", price_clp: 27990, image_url: "" },
    { id: "6", slug: "panda-bambu", name: "Panda Bamb\xFA", description: "Grande, suave y abrazable como nadie. El peluche gigante que querr\xE1s tener siempre cerca.", price_clp: 29990, image_url: "" }
  ];
  let products = mockProducts;
  try {
    const { data: dbProducts, error: prodError } = await supabase.from("products").select("id, name, description, price_clp, image_url, slug").eq("is_active", true);
    if (!prodError && dbProducts && dbProducts.length > 0) {
      products = dbProducts;
    }
  } catch {
  }
  function formatPrice(price) {
    return `$${(price / 1).toLocaleString("es-CL").replace(/,/g, ".")}`;
  }
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Peluches Personalizados con Mensaje de Voz \u2014 Teddy Bear Shop", "description": "Descubre nuestra colecci\xF3n de peluches personalizables con mensaje de voz. Ositos, conejitos, perritos y m\xE1s. El regalo que habla por ti. Env\xEDos a todo Chile." }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="py-12 md:py-20 bg-white"> <div class="main-wrapper-new"> <div class="text-center mb-16"> <h1 class="text-4xl md:text-5xl font-bold text-[#1E293B] mb-4">Nuestros Peluches</h1> <p class="text-lg text-[#64748B] max-w-2xl mx-auto">
Cada peluche incluye un mini-parlante oculto listo para grabar tu mensaje de voz personalizado.
</p> </div> <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"> ${products.map((product) => renderTemplate`<a${addAttribute(`/producto/${product.slug}`, "href")} class="group bg-white rounded-2xl p-6 shadow-[0_4px_6px_rgba(0,0,0,0.1)] hover:shadow-[0_10px_15px_rgba(0,0,0,0.1)] transition-all duration-200 hover:-translate-y-1 text-center block cursor-pointer"> <div class="w-48 h-48 mx-auto mb-5 bg-[#F1F5F9] rounded-full flex items-center justify-center overflow-hidden"> <svg class="w-32 h-32 text-[#2563EB]/30 group-hover:text-[#2563EB]/50 transition-colors duration-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"> <circle cx="12" cy="12" r="10"></circle> <circle cx="9" cy="10" r="1.5" fill="currentColor" stroke="none"></circle> <circle cx="15" cy="10" r="1.5" fill="currentColor" stroke="none"></circle> <path d="M8 14c0 0 1.5 3 4 3s4-3 4-3" stroke-width="1.5"></path> </svg> </div> <h3 class="text-xl font-bold text-[#1E293B] mb-2">${product.name}</h3> <p class="text-[#64748B] text-sm mb-3">${product.description}</p> <p class="text-2xl font-bold text-[#2563EB]">Desde ${formatPrice(product.price_clp)}</p> </a>`)} </div> </div> </section> ` })}`;
}, "/Users/test/Desktop/teddy-bear-shop/src/pages/peluches.astro", void 0);

const $$file = "/Users/test/Desktop/teddy-bear-shop/src/pages/peluches.astro";
const $$url = "/peluches";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Peluches,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
