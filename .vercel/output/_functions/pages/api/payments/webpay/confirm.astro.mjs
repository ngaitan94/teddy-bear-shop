import { Environment, WebpayPlus, Options } from 'transbank-sdk';
import { s as supabase } from '../../../../chunks/supabase_BDtHFrlm.mjs';
export { renderers } from '../../../../renderers.mjs';

const GET = async ({ url }) => {
  try {
    const token = url.searchParams.get("token_ws");
    if (!token) {
      return new Response(null, {
        status: 302,
        headers: {
          "Location": "/checkout?error=no_token",
          "Content-Type": "text/html"
        }
      });
    }
    if (!undefined                                        || !undefined                                 ) {
      console.error("Transbank credentials not configured");
      return new Response(null, {
        status: 302,
        headers: { "Location": "/checkout?error=config_error" }
      });
    }
    const commerceCode = undefined                                       ;
    const apiKey = undefined                                 ;
    const environment = undefined                                      === "production" ? Environment.Production : Environment.Integration;
    const tx = new WebpayPlus.Transaction(new Options(commerceCode, apiKey, environment));
    const commitResponse = await tx.commit(token);
    const { data: order, error: orderError } = await supabase.from("orders").select("*").eq("order_number", commitResponse.buyOrder).single();
    if (orderError || !order) {
      console.error("Order not found:", commitResponse.buyOrder);
      return new Response(null, {
        status: 302,
        headers: {
          "Location": `/checkout?error=order_not_found&order=${commitResponse.buyOrder}`,
          "Content-Type": "text/html"
        }
      });
    }
    const isAuthorized = commitResponse.status === "AUTHORIZED";
    const newPaymentStatus = isAuthorized ? "paid" : "failed";
    const newOrderStatus = isAuthorized ? "paid" : "failed";
    const { error: updateError } = await supabase.from("orders").update({
      payment_status: newPaymentStatus,
      status: newOrderStatus,
      payment_id: token,
      authorization_code: commitResponse.authorizationCode,
      payment_type: commitResponse.paymentTypeCode,
      installments: commitResponse.installmentsNumber,
      card_last_four: commitResponse.cardDetail?.cardNumber?.slice(-4),
      accounting_date: commitResponse.accountingDate,
      transaction_date: commitResponse.transactionDate,
      response_code: commitResponse.responseCode
    }).eq("order_number", commitResponse.buyOrder);
    if (updateError) {
      console.error("Error updating order:", updateError);
    }
    if (isAuthorized) {
      await sendConfirmationEmail(order);
    }
    const redirectUrl = isAuthorized ? `/pago/exito?order=${commitResponse.buyOrder}&token=${token}` : `/pago/fallido?order=${commitResponse.buyOrder}&error=${commitResponse.responseCode}`;
    return new Response(null, {
      status: 302,
      headers: {
        "Location": redirectUrl,
        "Content-Type": "text/html"
      }
    });
  } catch (error) {
    console.error("Webpay commit error:", error);
    return new Response(null, {
      status: 302,
      headers: {
        "Location": "/checkout?error=payment_failed",
        "Content-Type": "text/html"
      }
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
