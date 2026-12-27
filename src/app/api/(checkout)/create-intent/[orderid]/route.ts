import prisma from "@/utils/connect";
import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2023-08-16",
});

// Fix: added req as first parameter, fixed hardcoded amount, added try/catch
export const POST = async (
  req: NextRequest,
  { params }: { params: { orderid: string } }
) => {
  const { orderid } = params;

  try {
    const order = await prisma.order.findUnique({
      where: {
        id: orderid,
      },
    });

    if (!order) {
      return new NextResponse(
        JSON.stringify({ message: "Order not found" }),
        { status: 404 }
      );
    }

    // Fix: use actual order.price instead of hardcoded 100*100
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(Number(order.price) * 100),
      currency: "usd",
      automatic_payment_methods: {
        enabled: true,
      },
    });

    await prisma.order.update({
      where: {
        id: orderid,
      },
      data: { intent_id: paymentIntent.id },
    });

    return new NextResponse(
      JSON.stringify({ clientSecret: paymentIntent.client_secret }),
      {
        status: 200,
      }
    );
  } catch (err) {
    console.error("Payment intent error:", err);
    return new NextResponse(
      JSON.stringify({ message: "Something went wrong!" }),
      { status: 500 }
    );
  }
};
