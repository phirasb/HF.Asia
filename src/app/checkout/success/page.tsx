import Link from "next/link";
import Container from "@/components/Container";
import { getOrderByNumber } from "@/lib/orders";
import { formatCurrency } from "@/lib/currency";

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>;
}) {
  const { order: orderNumber } = await searchParams;
  const record = orderNumber ? getOrderByNumber(orderNumber) : null;

  if (!record) {
    return (
      <Container className="flex flex-col items-center gap-4 py-24 text-center">
        <h1 className="font-display text-3xl font-bold text-navy">Order not found</h1>
        <Link href="/gear" className="text-sm font-semibold text-magenta">
          Back to shop &rarr;
        </Link>
      </Container>
    );
  }

  const { order, items } = record;
  const paid = order.status === "paid";

  return (
    <Container className="flex flex-col items-center gap-6 py-24 text-center">
      <h1 className="font-display text-3xl font-bold text-navy">
        {paid ? "Payment confirmed — thank you!" : "Thank you for your order!"}
      </h1>
      <p className="max-w-md text-navy/70">
        Your order reference is <span className="font-semibold text-magenta">{order.order_number}</span>.{" "}
        {paid
          ? "We've received your payment and will start preparing your order."
          : "Our team will email you shortly to confirm payment and shipping — no charge has been made yet."}
      </p>

      <div className="w-full max-w-md rounded-2xl border border-navy/10 p-6 text-left">
        <h2 className="font-display font-bold text-navy">Order summary</h2>
        <div className="mt-3 flex flex-col gap-2 border-b border-navy/10 pb-3">
          {items.map((item) => (
            <div key={item.id} className="flex justify-between text-sm text-navy/80">
              <span>
                {item.name} &times; {item.qty}
              </span>
              <span className="font-semibold text-navy">{formatCurrency(item.price * item.qty)}</span>
            </div>
          ))}
        </div>
        <div className="mt-3 flex justify-between text-base">
          <span className="font-semibold text-navy">Total</span>
          <span className="font-bold text-magenta">{formatCurrency(order.total)}</span>
        </div>
      </div>

      <Link href="/gear" className="text-sm font-semibold text-magenta">
        Continue shopping &rarr;
      </Link>
    </Container>
  );
}
