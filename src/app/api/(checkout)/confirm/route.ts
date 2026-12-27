import prisma from "@/utils/connect";
import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2023-08-16",
});

// Stripe payment confirmation — updates order status after successful payment
export const POST = async (req: NextRequest) => {
  const payload = await req.text();
  const signature = req.headers.get("stripe-signature");

  try {
    const event = stripe.webhooks.constructEvent(
      payload,
      signature!,
      process.env.STRIPE_WEBHOOK_SECRET!
    );

    if (event.type === "payment_intent.succeeded") {
      const paymentIntent = event.data.object as Stripe.PaymentIntent;

      await prisma.order.update({
        where: { intent_id: paymentIntent.id },
        data: { status: "Paid" },
      });
    }

    return new NextResponse(JSON.stringify({ received: true }), { status: 200 });
  } catch (err) {
    console.error("Webhook error:", err);
    return new NextResponse(
      JSON.stringify({ message: "Webhook error" }),
      { status: 400 }
    );
  }
};

