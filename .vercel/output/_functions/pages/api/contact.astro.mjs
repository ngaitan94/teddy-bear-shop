import { s as supabase } from '../../chunks/supabase_BDtHFrlm.mjs';
export { renderers } from '../../renderers.mjs';

async function sendContactEmail(data) {
  {
    console.log("[Contact] RESEND_API_KEY not configured, logging only:", data);
    return { success: true, mocked: true };
  }
}
async function createContactTicket(data) {
  try {
    const { error } = await supabase.from("contact_messages").insert({
      name: data.name,
      email: data.email,
      subject: data.subject,
      order_number: data.orderNumber || null,
      message: data.message,
      status: "new",
      created_at: (/* @__PURE__ */ new Date()).toISOString()
    });
    if (error) {
      console.error("Error saving contact message to DB:", error);
    }
  } catch (error) {
    console.error("Error creating contact ticket:", error);
  }
}
const POST = async ({ request }) => {
  try {
    const body = await request.json();
    const { name, email, subject, orderNumber, message } = body;
    if (!name || !email || !subject || !message) {
      return new Response(JSON.stringify({ error: "Faltan campos requeridos" }), {
        status: 400,
        headers: { "Content-Type": "application/json" }
      });
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return new Response(JSON.stringify({ error: "Email inválido" }), {
        status: 400,
        headers: { "Content-Type": "application/json" }
      });
    }
    const data = { name, email, subject, orderNumber, message };
    const [emailResult] = await Promise.allSettled([
      sendContactEmail(data),
      createContactTicket(data)
    ]);
    if (emailResult.status === "rejected") {
      console.error("Failed to send contact email:", emailResult.reason);
    }
    return new Response(JSON.stringify({
      success: true,
      message: "Mensaje enviado correctamente. Te responderemos a la brevedad."
    }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  } catch (error) {
    console.error("Contact API Error:", error);
    return new Response(JSON.stringify({ error: "Error interno del servidor" }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  POST
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
