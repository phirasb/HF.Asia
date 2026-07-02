import Container from "@/components/Container";
import { listOrders } from "@/lib/orders";
import { listBookings } from "@/lib/bookings";
import { formatCurrency } from "@/lib/currency";

export const dynamic = "force-dynamic";

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ key?: string }>;
}) {
  const { key } = await searchParams;
  const accessKey = process.env.ADMIN_ACCESS_KEY;

  if (!accessKey || key !== accessKey) {
    return (
      <Container className="flex flex-col items-center gap-4 py-24 text-center">
        <h1 className="font-display text-2xl font-bold text-navy">Admin access required</h1>
        <p className="max-w-md text-sm text-navy/70">
          Append <code className="rounded bg-navy/5 px-1.5 py-0.5">?key=YOUR_ADMIN_ACCESS_KEY</code>{" "}
          to this page&apos;s URL. Set the <code className="rounded bg-navy/5 px-1.5 py-0.5">ADMIN_ACCESS_KEY</code>{" "}
          environment variable first — this is a simple shared-secret gate, not real
          authentication, so don&apos;t rely on it once real customer data is flowing through the
          site.
        </p>
      </Container>
    );
  }

  const orders = listOrders();
  const bookings = listBookings();

  return (
    <Container className="flex flex-col gap-16 py-16">
      <section>
        <h1 className="font-display text-2xl font-bold text-navy">Orders</h1>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-navy/10">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-navy/5 text-xs font-semibold uppercase tracking-wide text-navy/50">
              <tr>
                <th className="px-4 py-3">Order #</th>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Total</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Placed</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-t border-navy/10">
                  <td className="px-4 py-3 font-semibold text-navy">{order.order_number}</td>
                  <td className="px-4 py-3 text-navy/80">
                    {order.customer_name}
                    <div className="text-xs text-navy/50">{order.email}</div>
                  </td>
                  <td className="px-4 py-3 font-semibold text-magenta">
                    {formatCurrency(order.total)}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                        order.status === "paid"
                          ? "bg-green-100 text-green-700"
                          : "bg-orange/10 text-orange"
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-navy/60">{order.created_at}</td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-6 text-center text-navy/50">
                    No orders yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h1 className="font-display text-2xl font-bold text-navy">Booking requests</h1>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-navy/10">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-navy/5 text-xs font-semibold uppercase tracking-wide text-navy/50">
              <tr>
                <th className="px-4 py-3">Reference</th>
                <th className="px-4 py-3">Item</th>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Participants</th>
                <th className="px-4 py-3">Est. total</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.id} className="border-t border-navy/10">
                  <td className="px-4 py-3 font-semibold text-navy">{booking.reference}</td>
                  <td className="px-4 py-3 text-navy/80">
                    {booking.item_title}
                    <div className="text-xs uppercase tracking-wide text-navy/40">
                      {booking.type}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-navy/80">
                    {booking.name}
                    <div className="text-xs text-navy/50">{booking.email}</div>
                  </td>
                  <td className="px-4 py-3 text-navy/60">{booking.preferred_date}</td>
                  <td className="px-4 py-3 text-navy/60">{booking.participants}</td>
                  <td className="px-4 py-3 font-semibold text-magenta">
                    {formatCurrency(booking.estimated_total)}
                  </td>
                </tr>
              ))}
              {bookings.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-6 text-center text-navy/50">
                    No booking requests yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </Container>
  );
}
