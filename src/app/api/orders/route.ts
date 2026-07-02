import { NextRequest, NextResponse } from "next/server";
import { createOrder, setOrderStripeSession, type OrderItemInput } from "@/lib/orders";
import { getStripeClient, isStripeConfigured } from "@/lib/stripe";

type OrderRequestBody = {
  customerName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  subtotal: number;
  shipping: number;
  total: number;
  items: OrderItemInput[];
};

export async function POST(request: NextRequest) {
  const body = (await request.json()) as OrderRequestBody;

  if (!body.items || body.items.length === 0) {
    return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
  }

  const { orderNumber } = createOrder({
    customerName: body.customerName,
    email: body.email,
    phone: body.phone,
    address: body.address,
    city: body.city,
    country: body.country,
    subtotal: body.subtotal,
    shipping: body.shipping,
    total: body.total,
    items: body.items,
  });

  const origin = new URL(request.url).origin;

  if (isStripeConfigured()) {
    const stripe = getStripeClient();
    if (stripe) {
      const session = await stripe.checkout.sessions.create({
        mode: "payment",
        customer_email: body.email,
        line_items: body.items.map((item) => ({
          quantity: item.qty,
          price_data: {
            currency: "usd",
            unit_amount: Math.round(item.price * 100),
            product_data: { name: item.name },
          },
        })),
        shipping_options:
          body.shipping > 0
            ? [
                {
                  shipping_rate_data: {
                    type: "fixed_amount",
                    fixed_amount: { amount: Math.round(body.shipping * 100), currency: "usd" },
                    display_name: "Standard shipping",
                  },
                },
              ]
            : undefined,
        success_url: `${origin}/checkout/success?order=${orderNumber}`,
        cancel_url: `${origin}/checkout?cancelled=1`,
        metadata: { orderNumber },
      });

      setOrderStripeSession(orderNumber, session.id);

      return NextResponse.json({ orderNumber, redirectUrl: session.url });
    }
  }

  return NextResponse.json({ orderNumber, redirectUrl: `/checkout/success?order=${orderNumber}` });
}
