import { s as supabase } from '../../../chunks/supabase_BDtHFrlm.mjs';
import crypto from 'crypto';
export { renderers } from '../../../renderers.mjs';

function verifyMercadoPagoSignature(payload, signature, secret) {
  const expectedSignature = crypto.createHmac("sha256", secret).update(payload).digest("hex");
  return crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expectedSignature));
}
function verifyFlowSignature(payload, signature, secret) {
  const expectedSignature = crypto.createHmac("sha256", secret).update(payload).digest("hex");
  return crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expectedSignature));
}
async function handleMercadoPagoWebhook(data) {
  const { type, data: mpData } = data;
  if (type === "payment") {
    const paymentId = mpData.id;
    const response = await fetch(
      `https://api.mercadopago.com/v1/payments/${paymentId}`,
      {
        headers: {
          "Authorization": `Bearer ${undefined                                        }`
        }
      }
    );
    const payment = await response.json();
    if (payment.external_reference) {
      const orderNumber = payment.external_reference;
      const status = payment.status === "approved" ? "paid" : "failed";
      const orderStatus = payment.status === "approved" ? "paid" : "failed";
      const { error } = await supabase.from("orders").update({
        payment_status: status,
        status: orderStatus,
        payment_id: paymentId,
        authorization_code: payment.authorization_code?.toString(),
        payment_type: payment.payment_type_id,
        installments: payment.installments,
        card_last_four: payment.card?.last_four_digits,
        response_code: payment.status_detail,
        updated_at: (/* @__PURE__ */ new Date()).toISOString()
      }).eq("order_number", orderNumber);
      if (error) {
        console.error("Error updating order from Mercado Pago webhook:", error);
        throw error;
      }
      if (payment.status === "approved") {
        await sendConfirmationEmail(orderNumber);
      }
    }
  }
}
async function handleFlowWebhook(data) {
  const { commerceOrder, status, flowOrder, amount, currency } = data;
  if (!commerceOrder) return;
  const orderNumber = commerceOrder;
  const isApproved = status === 2;
  const { error } = await supabase.from("orders").update({
    payment_status: isApproved ? "paid" : "failed",
    status: isApproved ? "paid" : "failed",
    payment_id: flowOrder?.toString(),
    authorization_code: flowOrder?.toString(),
    response_code: status?.toString(),
    updated_at: (/* @__PURE__ */ new Date()).toISOString()
  }).eq("order_number", orderNumber);
  if (error) {
    console.error("Error updating order from Flow webhook:", error);
    throw error;
  }
  if (isApproved) {
    await sendConfirmationEmail(orderNumber);
  }
}
async function handleWebpayWebhook(data) {
  const { token, buyOrder, status, authorizationCode, paymentTypeCode, responseCode } = data;
  if (!buyOrder) return;
  const isAuthorized = status === "AUTHORIZED";
  const { error } = await supabase.from("orders").update({
    payment_status: isAuthorized ? "paid" : "failed",
    status: isAuthorized ? "paid" : "failed",
    payment_id: token,
    authorization_code: authorizationCode,
    payment_type: paymentTypeCode,
    response_code: responseCode?.toString(),
    updated_at: (/* @__PURE__ */ new Date()).toISOString()
  }).eq("order_number", buyOrder);
  if (error) {
    console.error("Error updating order from Webpay webhook:", error);
    throw error;
  }
  if (isAuthorized) {
    await sendConfirmationEmail(buyOrder);
  }
}
async function sendConfirmationEmail(orderNumber) {
  try {
    const { data: order } = await supabase.from("orders").select("*").eq("order_number", orderNumber).single();
    if (!order) return;
    console.log("Confirmation email would be sent to:", order.customer_email, "for order:", orderNumber);
    const resendApiKey = undefined                              ;
    if (resendApiKey) ;
  } catch (error) {
    console.error("Error sending confirmation email:", error);
  }
}
const POST = async ({ request }) => {
  try {
    const rawBody = await request.text();
    const headers = request.headers;
    const provider = headers.get("x-webhook-provider");
    const signature = headers.get("x-signature") || headers.get("x-flow-signature") || "";
    let payload;
    try {
      payload = JSON.parse(rawBody);
    } catch {
      return new Response(JSON.stringify({ error: "Invalid JSON payload" }), {
        status: 400,
        headers: { "Content-Type": "application/json" }
      });
    }
    if (provider === "mercadopago") {
      const secret = undefined                                          ;
      if (secret && signature) ;
      await handleMercadoPagoWebhook(payload);
    } else if (provider === "flow") {
      const secret = undefined                                   ;
      if (secret && signature) ;
      await handleFlowWebhook(payload);
    } else if (provider === "webpay") {
      await handleWebpayWebhook(payload);
    } else {
      return new Response(JSON.stringify({ error: "Unknown provider" }), {
        status: 400,
        headers: { "Content-Type": "application/json" }
      });
    }
    return new Response(JSON.stringify({ received: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  } catch (error) {
    console.error("Webhook error:", error);
    return new Response(JSON.stringify({ error: "Internal server error" }), {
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
