import { getDb } from "./db";

export type OrderItemInput = {
  slug: string;
  name: string;
  category: string;
  price: number;
  qty: number;
};

export type CreateOrderInput = {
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

export type OrderRecord = {
  id: number;
  order_number: string;
  customer_name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  subtotal: number;
  shipping: number;
  total: number;
  status: string;
  stripe_session_id: string | null;
  created_at: string;
};

export type OrderItemRecord = {
  id: number;
  order_id: number;
  slug: string;
  name: string;
  category: string;
  price: number;
  qty: number;
};

function generateOrderNumber(): string {
  return `HFA-${Math.floor(100000 + Math.random() * 900000)}`;
}

export function createOrder(input: CreateOrderInput): { orderNumber: string; id: number } {
  const db = getDb();
  const orderNumber = generateOrderNumber();

  db.exec("BEGIN");
  try {
    const insertOrder = db.prepare(`
      INSERT INTO orders
        (order_number, customer_name, email, phone, address, city, country, subtotal, shipping, total, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')
    `);
    const result = insertOrder.run(
      orderNumber,
      input.customerName,
      input.email,
      input.phone,
      input.address,
      input.city,
      input.country,
      input.subtotal,
      input.shipping,
      input.total
    );
    const orderId = Number(result.lastInsertRowid);

    const insertItem = db.prepare(`
      INSERT INTO order_items (order_id, slug, name, category, price, qty)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    for (const item of input.items) {
      insertItem.run(orderId, item.slug, item.name, item.category, item.price, item.qty);
    }

    db.exec("COMMIT");
    return { orderNumber, id: orderId };
  } catch (err) {
    db.exec("ROLLBACK");
    throw err;
  }
}

export function setOrderStripeSession(orderNumber: string, sessionId: string) {
  getDb()
    .prepare("UPDATE orders SET stripe_session_id = ? WHERE order_number = ?")
    .run(sessionId, orderNumber);
}

export function markOrderPaidBySessionId(sessionId: string) {
  getDb()
    .prepare("UPDATE orders SET status = 'paid' WHERE stripe_session_id = ?")
    .run(sessionId);
}

export function getOrderByNumber(
  orderNumber: string
): { order: OrderRecord; items: OrderItemRecord[] } | null {
  const db = getDb();
  const order = db
    .prepare("SELECT * FROM orders WHERE order_number = ?")
    .get(orderNumber) as OrderRecord | undefined;
  if (!order) return null;
  const items = db
    .prepare("SELECT * FROM order_items WHERE order_id = ?")
    .all(order.id) as OrderItemRecord[];
  return { order, items };
}

export function listOrders(limit = 50): OrderRecord[] {
  return getDb()
    .prepare("SELECT * FROM orders ORDER BY id DESC LIMIT ?")
    .all(limit) as OrderRecord[];
}
