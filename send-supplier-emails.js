// Teddy Bear Shop — Send Supplier Outreach Emails via Resend
// Uso: node send-supplier-emails.js
// Requiere: RESEND_API_KEY en .env

import { Resend } from 'resend';
import 'dotenv/config';

const resend = new Resend(process.env.RESEND_API_KEY);

const suppliers = [
  {
    name: 'Qingdao Sanliang Yipin',
    contact: 'Made-in-China Chat',
    url: 'https://es.made-in-china.com/co_svolumebag/',
    note: 'Enviar via chat Made-in-China (no email disponible)'
  },
  {
    name: 'Zhen Xiang Industrial',
    email: 'sales@zxelectronic.com', // Verificar en web
    name: 'Zhen Xiang Industrial',
    note: 'Usar formulario web https://www.zxelectronic.com/ o Alibaba message'
  },
  {
    name: 'Ningbo Jetech Electronic',
    email: 'info@jetech-electronic.com', // Verificar en Alibaba
    note: 'Usar Alibaba message: https://www.alibaba.com/product-detail/Wholesale-Bulk-Small-ABS-Plastic-Voice_1601070632434.html'
  },
  {
    name: 'GDP Toys Module',
    email: 'sales@gdphk.com',
    note: 'Web: https://www.gdphk.com/'
  },
  {
    name: 'Tung Wing Electronics',
    contact: 'Made-in-China Chat',
    url: 'https://tungwing-gift.en.made-in-china.com/',
    note: 'Enviar via chat Made-in-China'
  },
  {
    name: 'Yiwu Huaci Trading',
    contact: 'Made-in-China Chat',
    url: 'https://0b530e219d8bc66f.en.made-in-china.com/product/CJZrgOiHZakI/',
    note: 'Enviar via chat Made-in-China'
  }
];

const emailTemplate = (supplier) => ({
  from: 'Teddy Bear Shop <nicolas@teddybearshop.cl>',
  to: supplier.email || 'nicolas@teddybearshop.cl', // Fallback a CEO para prueba
  subject: 'RFQ: Custom Plush Toys with Integrated 10s Voice Recorder — Chile Market Launch',
  html: `
    <p>Estimado equipo de <strong>${supplier.name}</strong>,</p>
    
    <p>Mi nombre es <strong>Nicolás Gaitán</strong>, fundador de <strong>Teddy Bear Shop</strong> (Chile). 
    Estamos lanzando una marca de peluches personalizados con mensaje de voz grabado (máx. 10 segundos) para el mercado chileno.</p>
    
    <p>Buscamos un <strong>socio de manufactura a largo plazo</strong> para producir nuestra línea inicial.</p>
    
    <h3>Especificaciones Técnicas Requeridas</h3>
    <table border="1" cellpadding="8" style="border-collapse: collapse; width: 100%;">
      <tr><th>Parámetro</th><th>Especificación</th></tr>
      <tr><td>Modelos</td><td>6 diseños: Osito, Conejito, Perrito, Gatito, Monito, Panda</td></tr>
      <tr><td>Tamaños</td><td>25cm (S), 35cm (M), 45cm (L)</td></tr>
      <tr><td>Módulo Voz</td><td>Integrado, grabación 10s, reproducción botón único, pila reemplazable (CR2032 o similar)</td></tr>
      <tr><td>Calidad Audio</td><td>Claridad voz humana, volumen adecuado para habitación, sin distorsión</td></tr>
      <tr><td>Materiales</td><td>Poliéster hipoalergénico, relleno PP cotton, ojos/nariz seguridad EN71</td></tr>
      <tr><td>Costuras</td><td>Reforzadas, doble costura zonas tensión</td></tr>
      <tr><td>Packaging</td><td>Caja individual (diseño nuestro), inserto "Cómo escuchar" + QR</td></tr>
      <tr><td>Certificaciones</td><td>EN71-1/2/3, ISO 8124, REACH (requerido para importación Chile)</td></tr>
    </table>
    
    <h3>Solicitud Comercial</h3>
    <ol>
      <li><strong>Cotización FOB</strong> para MOQ 100, 200, 500 unidades por modelo/tamaño</li>
      <li><strong>Lead Time</strong>: Producción + envío marítimo/aéreo a Puerto San Antonio, Chile</li>
      <li><strong>Muestra Física</strong>: 3-5 unidades (modelos surtidos S/M/L) para evaluación calidad + audio
        <ul>
          <li>Dispuestos a pagar muestra + envío express (DHL/FedEx)</li>
          <li>Necesitamos recibir <strong>ANTES del 25 julio 2026</strong> para decisión</li>
        </ul>
      </li>
      <li><strong>Términos Pago</strong>: 50% anticipo, 50% contra BL / 30-60 días (negociable)</li>
      <li><strong>Garantía</strong>: Reemplazo unidades defectuosas (audio/costuras/seguridad) 12 meses</li>
    </ol>
    
    <h3>Próximos Pasos</h3>
    <p>Si pueden cumplir especificaciones, por favor respondan con:</p>
    <ul>
      <li>Catálogo modelos existentes adaptables</li>
      <li>Precio FOB por escalón MOQ</li>
      <li>Tiempo producción + opciones envío Chile</li>
      <li>Costo muestra express (3-5 unds) + tracking</li>
      <li>Certificados EN71/ISO disponibles</li>
      <li>Referencias clientes LatAm/Chile (si tienen)</li>
    </ul>
    
    <p><strong>Timeline objetivo</strong>: Decisión proveedor <strong>semana del 27 julio</strong>, orden muestra <strong>inmediata</strong>, producción <strong>agosto</strong> para lanzamiento <strong>septiembre</strong>.</p>
    
    <p>Quedo atento a su respuesta. Disponible para videollamada (Zoom/Teams/WeChat) esta semana para detalle técnico.</p>
    
    <hr>
    <p>Saludos cordiales,</p>
    <p><strong>Nicolás Gaitán</strong><br>
    Founder & CEO — Teddy Bear Shop<br>
    Chile | +56 9 XXXX XXXX | nicolas@teddybearshop.cl<br>
    Web (dev): localhost:4322 | Demo grabadora voz funcional</p>
  `
});

async function sendEmails() {
  console.log('📧 Enviando emails de outreach a proveedores...\n');
  
  for (const supplier of suppliers) {
    if (!supplier.email) {
      console.log(`⏭️  ${supplier.name}: No email disponible - usar ${supplier.contact} (${supplier.url})`);
      continue;
    }
    
    try {
      const email = emailTemplate(supplier);
      const result = await resend.emails.send(email);
      console.log(`✅ ${supplier.name}: Enviado (ID: ${result.data?.id})`);
    } catch (error) {
      console.error(`❌ ${supplier.name}: Error - ${error.message}`);
    }
    
    // Rate limit: 2 req/seg para Resend free tier
    await new Promise(r => setTimeout(r, 500));
  }
  
  console.log('\n📋 Resumen: Revisar SUPPLIER_EMAILS_READY_TO_SEND.md para templates chat/Alibaba');
  console.log('📝 Actualizar CONTACT LOG en SUPPLIER_OUTREACH_TEMPLATE.md tras cada envío');
}

sendEmails().catch(console.error);