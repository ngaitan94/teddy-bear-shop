import{f as c}from"./cart.BhgXelTq.js";import"./jsx-runtime.D_zvdyIk.js";import"./index.DBy5LfQW.js";function g(){if(typeof window>"u")return[];try{return JSON.parse(localStorage.getItem("teddy-bear-cart")||"[]")}catch{return[]}}function l(){const e=g(),a=document.getElementById("cart-items-list"),n=document.getElementById("cart-empty"),i=document.getElementById("cart-summary"),d=document.getElementById("summary-subtotal"),m=document.getElementById("summary-shipping"),h=document.getElementById("summary-total"),p=document.getElementById("shipping-notice"),f=document.getElementById("checkout-btn");if(e.length===0){a.innerHTML="",n.hidden=!1,i.hidden=!0;return}n.hidden=!0,i.hidden=!1,a.innerHTML=e.map(t=>{const s=(t.variantPrice+t.packagingPrice)*t.quantity,b=String(t.productName||"").replace(/[<>"&']/g,r=>({"<":"&lt;",">":"&gt;",'"':"&quot;","&":"&amp;","'":"&#39;"})[r]||r),k=String(t.variantName||"").replace(/[<>"&']/g,r=>({"<":"&lt;",">":"&gt;",'"':"&quot;","&":"&amp;","'":"&#39;"})[r]||r),E=String(t.packagingName||"").replace(/[<>"&']/g,r=>({"<":"&lt;",">":"&gt;",'"':"&quot;","&":"&amp;","'":"&#39;"})[r]||r);return`
          <li class="cart-item-full" data-id="${t.id}">
            <div class="cart-item-image">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true">
                <circle cx="12" cy="12" r="10"/>
                <circle cx="9" cy="10" r="1.5" fill="currentColor" stroke="none"/>
                <circle cx="15" cy="10" r="1.5" fill="currentColor" stroke="none"/>
                <path d="M8 14c0 0 1.5 3 4 3s4-3 4-3" stroke-width="1.5"/>
              </svg>
            </div>
            <div class="cart-item-info">
              <h3 class="cart-item-name">${b}</h3>
              <p class="cart-item-variant">${k}</p>
              <p class="cart-item-packaging">${E}</p>
              ${t.audioUrl?`
                <span class="cart-item-audio-badge">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"/>
                  </svg>
                  Mensaje de voz grabado (${Math.round(t.audioDuration||0)}s)
                </span>
              `:""}
            </div>
            <div class="cart-item-qty-price">
              <div class="quantity-selector">
                <button class="qty-btn" data-action="decrease" aria-label="Disminuir">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/></svg>
                </button>
                <span class="qty-value">${t.quantity}</span>
                <button class="qty-btn" data-action="increase" aria-label="Aumentar">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                </button>
              </div>
              <span class="cart-item-total">${c(s)}</span>
            </div>
            <button class="cart-item-remove" aria-label="Eliminar ${t.productName}">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="3 6 5 6 21 6"/>
                <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/>
              </svg>
            </button>
          </li>
        `}).join("");const u=e.reduce((t,s)=>t+(s.variantPrice+s.packagingPrice)*s.quantity,0),o=u>=5e4?0:4990,w=u+o;d.textContent=c(u),m.textContent=o===0?"Gratis":c(o),h.textContent=c(w),p.textContent=o===0?"¡Envío gratis aplicado!":`Agrega ${c(5e4-u)} más para envío gratis`,p.style.color=o===0?"#10b981":"#f97316",f.href="/checkout"}function y(e,a){const n=g(),i=n.find(m=>m.id===e);if(!i)return;const d=i.quantity+a;if(d<1){v(e);return}i.quantity=d,localStorage.setItem("teddy-bear-cart",JSON.stringify(n)),l(),window.dispatchEvent(new CustomEvent("cart-updated"))}function v(e){const a=g().filter(n=>n.id!==e);localStorage.setItem("teddy-bear-cart",JSON.stringify(a)),l(),window.dispatchEvent(new CustomEvent("cart-updated"))}l();window.addEventListener("storage",e=>{e.key==="teddy-bear-cart"&&l()});window.addEventListener("cart-updated",l);document.getElementById("cart-items-list")?.addEventListener("click",e=>{const a=e.target.closest("button");if(!a)return;const n=a.closest(".cart-item-full");if(!n)return;const i=n.dataset.id;a.closest('[data-action="increase"]')?y(i,1):a.closest('[data-action="decrease"]')?y(i,-1):a.closest(".cart-item-remove")&&v(i)});
