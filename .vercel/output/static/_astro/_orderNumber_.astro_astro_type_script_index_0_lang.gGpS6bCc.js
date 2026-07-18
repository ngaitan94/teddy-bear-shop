const o=new URLSearchParams(window.location.search),s=o.get("order")||o.get("orden")||"TB-"+Date.now().toString(36).toUpperCase(),l=o.get("email")||"tu@email.cl",a=o.get("status");document.getElementById("order-number-display").textContent=s;document.getElementById("order-email-display").textContent=l;const d=document.querySelector(".confirmation-header");document.querySelector(".success-icon-large");a==="success"||(a==="failed"?d.innerHTML=`
        <div class="failure-icon-large">
          <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="1.5" aria-hidden="true">
            <circle cx="12" cy="12" r="10"/>
            <line x1="15" y1="9" x2="9" y2="15"/>
            <line x1="9" y1="9" x2="15" y2="15"/>
          </svg>
        </div>
        <h1>Pago no completado</h1>
        <p class="confirmation-subtitle">No pudimos procesar tu pago. Por favor, inténtalo nuevamente.</p>
      `:(a==="pending"||a==="payment_pending")&&(d.innerHTML=`
        <div class="pending-icon-large">
          <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="1.5" aria-hidden="true">
            <circle cx="12" cy="12" r="10"/>
            <path d="M12 6v6l4 2"/>
          </svg>
        </div>
        <h1>Pago pendiente</h1>
        <p class="confirmation-subtitle">Tu orden está creada. Completa el pago para confirmar tu pedido.</p>
      `));document.getElementById("copy-order-btn")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(s);const e=document.getElementById("copy-order-btn"),n=e.innerHTML;e.innerHTML=`
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
          Copiado
        `,e.style.color="#10b981",e.style.borderColor="#10b981",setTimeout(()=>{e.innerHTML=n,e.style.color="",e.style.borderColor=""},2e3)}catch(e){console.error("Error copiando:",e)}});if(a==="failed"||a==="pending"||a==="payment_pending"){const e=document.getElementById("retry-payment-section"),n=document.getElementById("retry-payment-btn");e&&(e.hidden=!1),n&&(n.href=`/checkout?retry=${s}`)}function g(){try{const e=localStorage.getItem("last-order-"+s);if(e){const n=JSON.parse(e);p(n),u(n),m(n)}else c()}catch{c()}}function c(){p({items:[{name:"Osito Café",variant:"Mediano (35cm)",packaging:"Estuche Premium",qty:1,price:29980,audio:!0,audioDuration:8},{name:"Conejito Blanco",variant:"Grande (50cm)",packaging:"Caja Básica",qty:1,price:24990,audio:!1}],subtotal:54970,shipping:0,total:54970}),u({name:"Juan Pérez",address:"Av. Providencia 123, Depto 45",commune:"Providencia",region:"Metropolitana",city:"Santiago",phone:"+56 9 1234 5678",email:l}),m({audioMessages:[{productName:"Osito Café",duration:8,url:null}]})}function p(e){const n=document.getElementById("order-details"),r=e.items.map(t=>`
        <div class="order-item">
          <div class="order-item-info">
            <h4>${t.name}</h4>
            <p>${t.variant} · ${t.packaging} · Cantidad: ${t.qty}</p>
            ${t.audio?'<span class="audio-badge">🎤 Mensaje de voz incluido</span>':""}
          </div>
          <span class="order-item-price">${i(t.price*t.qty)}</span>
        </div>
      `).join("");n.innerHTML=`
        <h3>Detalle del pedido</h3>
        <div class="order-items-list">${r}</div>
        <div class="order-totals">
          <div class="total-row"><span>Subtotal</span><span>${i(e.subtotal)}</span></div>
          <div class="total-row"><span>Envío</span><span>${e.shipping===0?"Gratis":i(e.shipping)}</span></div>
          <div class="total-row total-final"><span>Total pagado</span><span>${i(e.total)}</span></div>
        </div>
      `}function u(e){const n=document.getElementById("shipping-info");n.innerHTML=`
        <h3>Envío a</h3>
        <address>
          <p><strong>${e.name}</strong></p>
          <p>${e.address}</p>
          <p>${e.commune}, ${e.region}</p>
          <p>${e.city}</p>
          <p>Tel: ${e.phone}</p>
          <p>Email: ${e.email}</p>
        </address>
      `}function m(e){const n=document.getElementById("audio-messages"),r=document.getElementById("audio-list");e.audioMessages&&e.audioMessages.length>0&&(n.hidden=!1,r.innerHTML=e.audioMessages.map(t=>`
          <div class="audio-item">
            <div class="audio-info">
              <span class="audio-product">${t.productName}</span>
              <span class="audio-duration">${Math.round(t.duration)}s</span>
            </div>
            ${t.url?`
              <audio src="${t.url}" controls class="audio-player"></audio>
            `:`
              <span class="audio-pending">Audio procesándose...</span>
            `}
          </div>
        `).join(""))}function i(e){return"$"+e.toLocaleString("es-CL")}g();
