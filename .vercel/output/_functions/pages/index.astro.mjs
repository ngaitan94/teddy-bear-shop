import { e as createComponent, l as renderComponent, r as renderTemplate, m as maybeRenderHead, g as addAttribute } from '../chunks/astro/server_CejyzmjX.mjs';
import 'piccolore';
import { $ as $$Layout } from '../chunks/Layout_weKmNM6D.mjs';
import { s as supabase } from '../chunks/supabase_BDtHFrlm.mjs';
export { renderers } from '../renderers.mjs';

const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const mockProducts = [
    { id: "1", slug: "osito-cafe", name: "Osito Caf\xE9", description: 'El cl\xE1sico que nunca falla. Su pelaje caf\xE9 suave y mirada tierna lo hacen el favorito de todos. Perfecto para decir "te quiero" sin vueltas.', price_clp: 24990, image_url: "" },
    { id: "2", slug: "conejito-blanco", name: "Conejito Blanco", description: "Blanco, esponjoso y con una carita que derrite corazones. Ideal para alguien dulce, delicada y especial.", price_clp: 24990, image_url: "" },
    { id: "3", slug: "perrito-golden", name: "Perrito Golden", description: "La lealtad de un golden retriever en un peluche. Para ese amigo o pareja que siempre est\xE1 ah\xED, fiel como un perro.", price_clp: 26990, image_url: "" },
    { id: "4", slug: "gatito-atigrado", name: "Gatito Atigrado", description: "Con sus rayitas y cara de independiente, pero en el fondo solo quiere cari\xF1o. Para los amantes de los gatos.", price_clp: 25990, image_url: "" },
    { id: "5", slug: "monito-capuchino", name: "Monito Capuchino", description: "Travieso, curioso y lleno de energ\xEDa. Para esa persona que siempre te saca una sonrisa.", price_clp: 27990, image_url: "" },
    { id: "6", slug: "panda-bambu", name: "Panda Bamb\xFA", description: "Grande, suave y abrazable como nadie. El peluche gigante que querr\xE1s tener siempre cerca. Para abrazos largos.", price_clp: 29990, image_url: "" }
  ];
  const mockPackaging = [
    { id: "1", slug: "basica", name: "Caja B\xE1sica", description: "Caja de regalo simple con cierre adhesivo. Elegante y sobria.", price_clp: 0 },
    { id: "2", slug: "premium", name: "Estuche Premium", description: "Caja con luces LED c\xE1lidas, tapa decorativa y espacio para dedicatoria. El unboxing perfecto.", price_clp: 7990 },
    { id: "3", slug: "termica", name: "Bolsa T\xE9rmica", description: "Para env\xEDos al sur con protecci\xF3n t\xE9rmica. Ideal para zonas fr\xEDas.", price_clp: 4990 }
  ];
  let products = mockProducts;
  let packaging = mockPackaging;
  try {
    const { data: dbProducts, error: prodError } = await supabase.from("products").select("id, name, description, price_clp, image_url, slug").eq("is_active", true);
    if (!prodError && dbProducts && dbProducts.length > 0) {
      products = dbProducts;
    }
    const { data: dbPackaging, error: packError } = await supabase.from("packaging_options").select("id, name, description, price_clp, slug").eq("is_active", true);
    if (!packError && dbPackaging && dbPackaging.length > 0) {
      packaging = dbPackaging;
    }
  } catch {
  }
  function formatPrice(price) {
    return `$${(price / 1).toLocaleString("es-CL").replace(/,/g, ".")}`;
  }
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Teddy Bear Shop \u2014 El Regalo que Habla por Ti | Peluches con Mensaje de Voz", "description": "Peluches personalizados con tu mensaje de voz. Elige, graba y env\xEDa tu voz en un peluche a todo Chile. El regalo perfecto para cumplea\xF1os, aniversarios y San Valent\xEDn." }, { "default": async ($$result2) => renderTemplate`  ${maybeRenderHead()}<section class="relative overflow-hidden bg-gradient-to-br from-[#1E293B] via-[#2563EB] to-[#1D4ED8] min-h-[90vh] flex items-center"> <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(249,115,22,0.2)_0%,transparent_60%)]"></div> <div class="relative z-10 main-wrapper-new w-full"> <div class="max-w-3xl py-16 md:py-24"> <span class="inline-block bg-white/15 text-white/90 px-4 py-2 rounded-full text-sm font-semibold mb-6 backdrop-blur-sm">
🧸 Hecho en Chile con cariño
</span> <h1 class="text-white mb-4"> <span class="block text-4xl md:text-6xl font-light text-blue-100 leading-tight">El regalo que</span> <span class="block text-5xl md:text-7xl font-extrabold text-white leading-tight mt-1">habla por ti</span> </h1> <p class="text-lg md:text-xl text-blue-100/90 max-w-xl leading-relaxed mb-8">
Un peluche suave con tu mensaje de voz adentro. Elige, graba hasta 10 segundos 
          y sorprende a quien más quieres. Llegamos a todo Chile.
</p> <div class="flex flex-wrap gap-4"> <a href="#catalogo" class="inline-block bg-[#F97316] hover:bg-[#EA580C] text-white font-semibold px-8 py-4 rounded-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg cursor-pointer text-center min-w-[200px]">
Empezar ahora
</a> <a href="#como-funciona" class="inline-block bg-transparent hover:bg-white/10 text-white font-semibold px-8 py-4 rounded-lg border-2 border-white/30 hover:border-white transition-all duration-200 cursor-pointer text-center min-w-[180px]">
Cómo funciona
</a> </div> </div> </div> </section>  <section id="como-funciona" class="py-20 md:py-28 bg-white"> <div class="main-wrapper-new"> <h2 class="text-3xl md:text-4xl font-bold text-center text-[#1E293B] mb-4">Tres pasos para emocionar</h2> <p class="text-center text-[#64748B] text-lg max-w-xl mx-auto mb-16">
Más fácil que comprar un ramo de flores, más memorable que cualquier cosa envuelta
</p> <div class="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto"> <div class="text-center p-8 bg-[#F8FAFC] rounded-2xl shadow-[0_4px_6px_rgba(0,0,0,0.1)] hover:shadow-[0_10px_15px_rgba(0,0,0,0.1)] transition-all duration-200 hover:-translate-y-1"> <div class="w-16 h-16 rounded-full bg-[#2563EB] text-white text-2xl font-bold flex items-center justify-center mx-auto mb-5">🎁</div> <h3 class="text-xl font-bold text-[#1E293B] mb-3">1. Elige tu peluche</h3> <p class="text-[#64748B] leading-relaxed">Selecciona el animalito que más le guste. ¿Osito clásico? ¿Conejito blanco? ¿Panda gigante? Tú decides.</p> </div> <div class="text-center p-8 bg-[#F8FAFC] rounded-2xl shadow-[0_4px_6px_rgba(0,0,0,0.1)] hover:shadow-[0_10px_15px_rgba(0,0,0,0.1)] transition-all duration-200 hover:-translate-y-1"> <div class="w-16 h-16 rounded-full bg-[#2563EB] text-white text-2xl font-bold flex items-center justify-center mx-auto mb-5">🎤</div> <h3 class="text-xl font-bold text-[#1E293B] mb-3">2. Graba tu voz</h3> <p class="text-[#64748B] leading-relaxed">Desde tu celular o compu, graba hasta 10 segundos. Un "te quiero", una canción, un chiste interno. Lo que salga del corazón.</p> </div> <div class="text-center p-8 bg-[#F8FAFC] rounded-2xl shadow-[0_4px_6px_rgba(0,0,0,0.1)] hover:shadow-[0_10px_15px_rgba(0,0,0,0.1)] transition-all duration-200 hover:-translate-y-1"> <div class="w-16 h-16 rounded-full bg-[#2563EB] text-white text-2xl font-bold flex items-center justify-center mx-auto mb-5">📦</div> <h3 class="text-xl font-bold text-[#1E293B] mb-3">3. Llega y emociona</h3> <p class="text-[#64748B] leading-relaxed">Lo enviamos a todo Chile con tracking. Cuando aprieten la patita del peluche, tu voz los va a sorprender. Lagrimita asegurada.</p> </div> </div> </div> </section>  <section id="catalogo" class="py-20 md:py-28 bg-[#F8FAFC]"> <div class="main-wrapper-new"> <h2 class="text-3xl md:text-4xl font-bold text-center text-[#1E293B] mb-4">Nuestros Peluches</h2> <p class="text-center text-[#64748B] text-lg max-w-xl mx-auto mb-16">
Cada uno viene con un mini-parlante oculto listo para tu mensaje
</p> <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"> ${products.map((product) => renderTemplate`<a${addAttribute(`/producto/${product.slug}`, "href")} class="group bg-white rounded-2xl p-6 shadow-[0_4px_6px_rgba(0,0,0,0.1)] hover:shadow-[0_10px_15px_rgba(0,0,0,0.1)] transition-all duration-200 hover:-translate-y-1 text-center block cursor-pointer"> <div class="w-48 h-48 mx-auto mb-5 bg-[#F1F5F9] rounded-full flex items-center justify-center overflow-hidden"> <svg class="w-32 h-32 text-[#2563EB]/30 group-hover:text-[#2563EB]/50 transition-colors duration-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"> <circle cx="12" cy="12" r="10"></circle> <circle cx="9" cy="10" r="1.5" fill="currentColor" stroke="none"></circle> <circle cx="15" cy="10" r="1.5" fill="currentColor" stroke="none"></circle> <path d="M8 14c0 0 1.5 3 4 3s4-3 4-3" stroke-width="1.5"></path> </svg> </div> <h3 class="text-xl font-bold text-[#1E293B] mb-2">${product.name}</h3> <p class="text-[#64748B] text-sm mb-3">${product.description}</p> <p class="text-2xl font-bold text-[#2563EB]">Desde ${formatPrice(product.price_clp)}</p> </a>`)} </div> <div class="text-center mt-12"> <a href="/peluches" class="inline-block bg-[#F97316] hover:bg-[#EA580C] text-white font-semibold px-10 py-4 rounded-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg cursor-pointer text-lg">
Ver todos los peluches
</a> </div> </div> </section>  <section class="py-20 md:py-28 bg-white"> <div class="main-wrapper-new"> <h2 class="text-3xl md:text-4xl font-bold text-center text-[#1E293B] mb-4">Elige tu packaging</h2> <p class="text-center text-[#64748B] text-lg max-w-xl mx-auto mb-16">
Cada detalle cuenta. Elige cómo quieres que llegue tu sorpresa
</p> <div class="grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto"> ${packaging.map((option) => renderTemplate`<div class="text-center p-8 bg-[#F8FAFC] rounded-2xl border-2 border-transparent hover:border-[#2563EB] shadow-[0_4px_6px_rgba(0,0,0,0.1)] hover:shadow-[0_10px_15px_rgba(0,0,0,0.1)] transition-all duration-200 cursor-pointer"> <div class="w-16 h-16 mx-auto mb-4 bg-[#2563EB]/10 rounded-xl flex items-center justify-center"> <svg class="w-8 h-8 text-[#2563EB]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"> <path d="M16.5 9.4l-9-5.19M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path> <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline> <line x1="12" y1="22.08" x2="12" y2="12"></line> </svg> </div> <h3 class="text-lg font-bold text-[#1E293B] mb-2">${option.name}</h3> <p class="text-[#64748B] text-sm mb-3">${option.description}</p> <p class="text-xl font-bold text-[#2563EB]"> ${option.price_clp === 0 ? "Incluido" : `${formatPrice(option.price_clp)}`} </p> </div>`)} </div> </div> </section>  <section class="py-20 md:py-28 bg-[#1E293B] text-white"> <div class="main-wrapper-new text-center"> <p class="text-sm font-semibold text-[#F97316] uppercase tracking-widest mb-4">Lo que dicen de nosotros</p> <div class="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto text-left"> <div class="bg-white/5 rounded-2xl p-8 backdrop-blur-sm"> <div class="flex text-[#F97316] mb-4">★★★★★</div> <p class="text-blue-100 leading-relaxed mb-6">
"Le regalé un osito a mi mamá para su cumpleaños con un mensaje grabado. Cuando apretó la patita y escuchó mi voz, lloró como niña. 10/10, el mejor regalo que le he dado."
</p> <cite class="not-italic font-semibold text-white">— Camila, Santiago</cite> </div> <div class="bg-white/5 rounded-2xl p-8 backdrop-blur-sm"> <div class="flex text-[#F97316] mb-4">★★★★★</div> <p class="text-blue-100 leading-relaxed mb-6">
"Mi polola vive en región y yo en Santiago. Le mandé un conejito con un 'te amo' todas las noches. Ahora duerme abrazada de él. Mejor que cualquier flor."
</p> <cite class="not-italic font-semibold text-white">— Matías, Santiago</cite> </div> <div class="bg-white/5 rounded-2xl p-8 backdrop-blur-sm"> <div class="flex text-[#F97316] mb-4">★★★★★</div> <p class="text-blue-100 leading-relaxed mb-6">
"Mi hija vive en el extranjero y le regalé un panda con mi voz. Dice que cuando extraña, aprieta la patita y se siente como si estuviera conmigo. Lo mejor que he comprado."
</p> <cite class="not-italic font-semibold text-white">— Patricia, Viña del Mar</cite> </div> </div> <div class="grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto mt-16"> <div class="text-center p-6 bg-white/5 rounded-2xl backdrop-blur-sm"> <div class="text-3xl font-bold text-[#F97316] mb-2">+500</div> <p class="text-blue-200">Peluches enviados</p> </div> <div class="text-center p-6 bg-white/5 rounded-2xl backdrop-blur-sm"> <div class="text-3xl font-bold text-[#F97316] mb-2">98%</div> <p class="text-blue-200">Clientes felices</p> </div> <div class="text-center p-6 bg-white/5 rounded-2xl backdrop-blur-sm"> <div class="text-3xl font-bold text-[#F97316] mb-2">24-48h</div> <p class="text-blue-200">Envío a todo Chile</p> </div> </div> </div> </section>  <section class="py-20 md:py-28 bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] text-white text-center"> <div class="main-wrapper-new"> <p class="text-sm font-semibold text-[#F97316] uppercase tracking-widest mb-4">Lanzamiento</p> <h2 class="text-3xl md:text-4xl font-bold mb-4">Hoy es el día perfecto para emocionar</h2> <p class="text-lg md:text-xl text-blue-100 max-w-xl mx-auto mb-10">
No necesitas una ocasión especial para regalar un pedacito de ti. 
        Elige, graba y envía. Tu voz espera en un peluche.
</p> <a href="#catalogo" class="inline-block bg-[#F97316] hover:bg-[#EA580C] text-white font-semibold px-10 py-4 rounded-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg cursor-pointer text-lg">
Empezar ahora
</a> </div> </section> ` })}`;
}, "/Users/test/Desktop/teddy-bear-shop/src/pages/index.astro", void 0);

const $$file = "/Users/test/Desktop/teddy-bear-shop/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
