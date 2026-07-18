import { Environment, WebpayPlus, Options } from 'transbank-sdk';
import { s as supabase } from '../../../../chunks/supabase_BDtHFrlm.mjs';
export { renderers } from '../../../../renderers.mjs';

const GET = async ({ url }) => {
  try {
    const token = url.searchParams.get("token");
    const orderNumber = url.searchParams.get("order");
    if (!token || !orderNumber) {
      return new Response(JSON.stringify({ error: "Token y orden requeridos" }), {
        status: 400,
        headers: { "Content-Type": "application/json" }
      });
    }
    if (!undefined                                        || !undefined                                 ) {
      return new Response(JSON.stringify({ error: "Transbank no configurado" }), {
        status: 500,
        headers: { "Content-Type": "application/json" }
      });
    }
    const commerceCode = undefined                                       ;
    const apiKey = undefined                                 ;
    const environment = undefined                                      === "production" ? Environment.Production : Environment.Integration;
    const tx = new WebpayPlus.Transaction(new Options(commerceCode, apiKey, environment));
    const statusResponse = await tx.status(token);
    const { data: order, error: orderError } = await supabase.from("orders").select("*").eq("order_number", orderNumber).single();
    if (orderError || !order) {
      return new Response(JSON.stringify({ error: "Orden no encontrada" }), {
        status: 404,
        headers: { "Content-Type": "application/json" }
      });
    }
    const isAuthorized = statusResponse.status === "AUTHORIZED";
    if (isAuthorized && order.payment_status !== "paid") {
      const { error: updateError } = await supabase.from("orders").update({
        payment_status: "paid",
        status: "paid",
        authorization_code: statusResponse.authorizationCode,
        payment_type: statusResponse.paymentTypeCode,
        installments: statusResponse.installmentsNumber,
        card_last_four: statusResponse.cardDetail?.cardNumber?.slice(-4),
        accounting_date: statusResponse.accountingDate,
        transaction_date: statusResponse.transactionDate,
        response_code: statusResponse.responseCode
      }).eq("order_number", orderNumber);
      if (updateError) {
        console.error("Error updating order:", updateError);
      } else {
        await sendConfirmationEmail(order);
      }
    }
    return new Response(JSON.stringify({
      success: true,
      status: statusResponse.status,
      authorized: isAuthorized,
      amount: statusResponse.amount,
      buyOrder: statusResponse.buyOrder,
      authorizationCode: statusResponse.authorizationCode,
      paymentType: statusResponse.paymentTypeCode,
      installments: statusResponse.installmentsNumber,
      cardDetail: statusResponse.cardDetail,
      accountingDate: statusResponse.accountingDate,
      transactionDate: statusResponse.transactionDate,
      responseCode: statusResponse.responseCode
    }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  } catch (error) {
    console.error("Webpay status error:", error);
    return new Response(JSON.stringify({
      error: "Error al consultar estado",
      details: error instanceof Error ? error.message : "Unknown error"
    }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
};
async function sendConfirmationEmail(order) {
  try {
    console.log("Confirmation email would be sent to:", order.customer_email);
  } catch (error) {
    console.error("Error sending confirmation email:", error);
  }
}

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
