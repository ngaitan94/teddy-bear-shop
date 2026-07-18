import { e as createComponent, l as renderComponent, r as renderTemplate, h as createAstro, m as maybeRenderHead, g as addAttribute } from '../../chunks/astro/server_CejyzmjX.mjs';
import 'piccolore';
import { $ as $$Layout } from '../../chunks/Layout_weKmNM6D.mjs';
import { s as supabase } from '../../chunks/supabase_BDtHFrlm.mjs';
export { renderers } from '../../renderers.mjs';

const $$Astro = createAstro();
async function getStaticPaths() {
  const slugs = [
    "osito-cafe",
    "conejito-blanco",
    "perrito-golden",
    "gatito-atigrado",
    "monito-capuchino",
    "panda-bambu"
  ];
  return slugs.map((slug) => ({ params: { id: slug } }));
}
const $$id = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$id;
  const { id } = Astro2.params;
  const productMockData = {
    "osito-cafe": {
      id: "1",
      slug: "osito-cafe",
      name: "Osito Caf\xE9",
      description: "El osito de toda la vida, pero con un secreto: tu voz guardada en su interior. Su color caf\xE9 cl\xE1sico y su expresi\xF3n tierna lo convierten en el compa\xF1ero perfecto para cualquier momento. Ideal para parejas, hijos o mejores amigos. Incluye parlante oculto de alta calidad con bater\xEDa recargable USB-C.",
      price_clp: 24990,
      image_url: "",
      category: "peluche"
    },
    "conejito-blanco": {
      id: "2",
      slug: "conejito-blanco",
      name: "Conejito Blanco",
      description: "Suavidad absoluta. Este conejito blanco es puro amor en forma de peluche. Sus orejas largas y su pelaje esponjoso invitan a abrazarlo sin soltarlo. Perfecto para regalar a alguien dulce, delicada y especial. El parlante va oculto en su pancita.",
      price_clp: 24990,
      image_url: "",
      category: "peluche"
    },
    "perrito-golden": {
      id: "3",
      slug: "perrito-golden",
      name: "Perrito Golden",
      description: "Orejas ca\xEDdas, mirada fiel y un color dorado que enamora. Este perrito captura la esencia del mejor amigo del hombre. Para esa persona que siempre est\xE1 ah\xED, incondicional. Con parlante de voz oculto.",
      price_clp: 26990,
      image_url: "",
      category: "peluche"
    },
    "gatito-atigrado": {
      id: "4",
      slug: "gatito-atigrado",
      name: "Gatito Atigrado",
      description: "Atigrado, curioso y con una personalidad \xFAnica. Este gatito es para los verdaderos amantes de los felinos. Su dise\xF1o detallado incluye bigotes y rayas que lo hacen hiperrealista. El parlante va en su patita.",
      price_clp: 25990,
      image_url: "",
      category: "peluche"
    },
    "monito-capuchino": {
      id: "5",
      slug: "monito-capuchino",
      name: "Monito Capuchino",
      description: "Con su carita p\xEDcara y sus grandes ojos, este monito es pura alegr\xEDa. Su cola larga y sus manitas abrazables lo hacen \xFAnico. Ideal para esa persona que siempre te saca una sonrisa, incluso en los d\xEDas grises.",
      price_clp: 27990,
      image_url: "",
      category: "peluche"
    },
    "panda-bambu": {
      id: "6",
      slug: "panda-bambu",
      name: "Panda Bamb\xFA",
      description: "El rey de los abrazos. Este panda gigante de 45cm es imposible de resistir. Su pelaje blanco y negro contrasta con una suavidad que invita a dormir abrazado de \xE9l. Perfecto para quienes necesitan un abrazo largo. Parlante de alta potencia.",
      price_clp: 29990,
      image_url: "",
      category: "peluche"
    }
  };
  const mockProduct = productMockData[id || "osito-cafe"] || productMockData["osito-cafe"];
  const mockVariants = [
    { id: "v1", product_id: "1", name: "Mediano (35cm)", price_clp: mockProduct.price_clp, stock: 10 },
    { id: "v2", product_id: "1", name: "Grande (50cm)", price_clp: mockProduct.price_clp + 1e4, stock: 5 },
    { id: "v3", product_id: "1", name: "Gigante (70cm)", price_clp: mockProduct.price_clp + 2e4, stock: 3 }
  ];
  const mockPackaging = [
    { id: "p1", slug: "basica", name: "Caja B\xE1sica", description: "Caja de regalo simple con cierre adhesivo. Elegante y sobria.", price_clp: 0, image_url: null },
    { id: "p2", slug: "premium", name: "Estuche Premium", description: "Caja con luces LED c\xE1lidas, tapa decorativa y espacio para dedicatoria. El unboxing perfecto.", price_clp: 7990, image_url: null },
    { id: "p3", slug: "termica", name: "Bolsa T\xE9rmica", description: "Para env\xEDos al sur con protecci\xF3n t\xE9rmica. Ideal para zonas fr\xEDas.", price_clp: 4990, image_url: null }
  ];
  let product = mockProduct;
  let variants = mockVariants;
  let packaging = mockPackaging;
  try {
    const { data: dbProduct, error: prodError } = await supabase.from("products").select("*").eq("slug", id).eq("is_active", true).single();
    if (!prodError && dbProduct) {
      product = dbProduct;
      const { data: dbVariants } = await supabase.from("product_variants").select("*").eq("product_id", product.id).eq("is_active", true);
      if (dbVariants && dbVariants.length > 0) {
        variants = dbVariants;
      }
      const { data: dbPackaging } = await supabase.from("packaging_options").select("*").eq("is_active", true);
      if (dbPackaging && dbPackaging.length > 0) {
        packaging = dbPackaging;
      }
    }
  } catch {
  }
  function formatPrice(price) {
    return `$${(price / 1).toLocaleString("es-CL").replace(/,/g, ".")}`;
  }
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": `${product.name} \u2014 Teddy Bear Shop`, "description": product.description }, { "default": async ($$result2) => renderTemplate`  ${maybeRenderHead()}<div class="bg-white border-b border-[#E2E8F0]"> <div class="main-wrapper-new py-4 text-sm text-[#64748B]"> <a href="/" class="hover:text-[#2563EB] transition-colors">Inicio</a> <span class="mx-2">/</span> <a href="/#catalogo" class="hover:text-[#2563EB] transition-colors">Peluches</a> <span class="mx-2">/</span> <span class="text-[#1E293B] font-medium">${product.name}</span> </div> </div>  <section class="py-12 md:py-20 bg-white"> <div class="main-wrapper-new"> <div class="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto"> <!-- Image --> <div class="bg-[#F1F5F9] rounded-3xl p-12 flex items-center justify-center aspect-square"> <svg class="w-64 h-64 text-[#2563EB]/20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"> <circle cx="12" cy="12" r="10"></circle> <circle cx="9" cy="10" r="1.5" fill="currentColor" stroke="none"></circle> <circle cx="15" cy="10" r="1.5" fill="currentColor" stroke="none"></circle> <path d="M8 14c0 0 1.5 3 4 3s4-3 4-3" stroke-width="1.5"></path> </svg> </div> <!-- Info --> <div class="flex flex-col gap-6"> <div> <span class="inline-block bg-[#2563EB]/10 text-[#2563EB] text-sm font-semibold px-3 py-1 rounded-full mb-4"> ${product.category || "Peluche"} </span> <h1 class="text-3xl md:text-4xl font-bold text-[#1E293B]">${product.name}</h1> </div> <p class="text-[#64748B] leading-relaxed text-lg">${product.description}</p> <p class="text-3xl font-bold text-[#2563EB]">${formatPrice(product.price_clp)}</p> <!-- Variants --> ${variants.length > 1 && renderTemplate`<div> <h3 class="text-sm font-semibold text-[#64748B] uppercase tracking-wider mb-3">Tamaño</h3> <div class="flex flex-wrap gap-3"> ${variants.map((variant) => renderTemplate`<label class="flex items-center gap-3 p-4 border-2 border-[#E2E8F0] rounded-xl cursor-pointer transition-all duration-200 hover:border-[#2563EB] has-[:checked]:border-[#2563EB] has-[:checked]:bg-[#2563EB]/5"> <input type="radio" name="variant"${addAttribute(variant.id, "value")} class="accent-[#2563EB] w-4 h-4"${addAttribute(variant === variants[0] ? true : void 0, "checked")}> <div> <p class="font-medium text-[#1E293B] text-sm">${variant.name}</p> <p class="text-[#2563EB] font-semibold text-sm">${formatPrice(variant.price_clp)}</p> </div> </label>`)} </div> </div>`} <!-- Packaging --> <div> <h3 class="text-sm font-semibold text-[#64748B] uppercase tracking-wider mb-3">Packaging</h3> <div class="flex flex-col gap-3"> ${packaging.map((option) => renderTemplate`<label class="flex items-center gap-4 p-4 border-2 border-[#E2E8F0] rounded-xl cursor-pointer transition-all duration-200 hover:border-[#F97316] has-[:checked]:border-[#F97316] has-[:checked]:bg-[#F97316]/5"> <input type="radio" name="packaging"${addAttribute(option.id, "value")} class="accent-[#F97316] w-4 h-4"${addAttribute(option.price_clp === 0 ? true : void 0, "checked")}> <div class="flex-1"> <p class="font-medium text-[#1E293B] text-sm">${option.name}</p> <p class="text-[#64748B] text-xs">${option.description}</p> </div> <p class="text-[#F97316] font-semibold text-sm whitespace-nowrap"> ${option.price_clp === 0 ? "Incluido" : formatPrice(option.price_clp)} </p> </label>`)} </div> </div> <!-- Actions --> <div class="flex flex-col sm:flex-row gap-4 pt-4"> <button class="flex-1 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg cursor-pointer text-lg">
Agregar al carrito
</button> <button class="flex-1 bg-[#F97316] hover:bg-[#EA580C] text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg cursor-pointer text-lg">
Personalizar mensaje
</button> </div> <!-- Features --> <div class="grid grid-cols-2 gap-4 pt-4 border-t border-[#E2E8F0]"> <div class="flex items-center gap-3 text-sm text-[#64748B]"> <svg class="w-5 h-5 text-[#2563EB] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"> <path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z"></path> <circle cx="12" cy="10" r="3"></circle> </svg>
Envío a todo Chile
</div> <div class="flex items-center gap-3 text-sm text-[#64748B]"> <svg class="w-5 h-5 text-[#2563EB] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"> <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect> <path d="M7 11V7a5 5 0 0 1 10 0v4"></path> </svg>
Pago seguro
</div> <div class="flex items-center gap-3 text-sm text-[#64748B]"> <svg class="w-5 h-5 text-[#2563EB] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"> <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path> </svg>
Mensaje de voz incluido
</div> <div class="flex items-center gap-3 text-sm text-[#64748B]"> <svg class="w-5 h-5 text-[#2563EB] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"> <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path> </svg>
Hecho con cariño
</div> </div> </div> </div> </div> </section> ` })}`;
}, "/Users/test/Desktop/teddy-bear-shop/src/pages/producto/[id].astro", void 0);

const $$file = "/Users/test/Desktop/teddy-bear-shop/src/pages/producto/[id].astro";
const $$url = "/producto/[id]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$id,
  file: $$file,
  getStaticPaths,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
