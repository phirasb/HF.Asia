import { getDb } from "./db";

export type CreateBookingInput = {
  type: "hike-fly" | "tandem" | "course";
  itemSlug: string;
  itemTitle: string;
  name: string;
  email: string;
  preferredDate: string;
  participants: number;
  notes: string;
  estimatedTotal: number;
};

export type BookingRecord = {
  id: number;
  reference: string;
  type: string;
  item_slug: string;
  item_title: string;
  name: string;
  email: string;
  preferred_date: string;
  participants: number;
  notes: string | null;
  estimated_total: number;
  status: string;
  created_at: string;
};

function generateReference(): string {
  return `HFA-BK-${Math.floor(100000 + Math.random() * 900000)}`;
}

export function createBooking(input: CreateBookingInput): { reference: string } {
  const reference = generateReference();
  getDb()
    .prepare(
      `INSERT INTO bookings
        (reference, type, item_slug, item_title, name, email, preferred_date, participants, notes, estimated_total, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')`
    )
    .run(
      reference,
      input.type,
      input.itemSlug,
      input.itemTitle,
      input.name,
      input.email,
      input.preferredDate,
      input.participants,
      input.notes,
      input.estimatedTotal
    );
  return { reference };
}

export function listBookings(limit = 50): BookingRecord[] {
  return getDb()
    .prepare("SELECT * FROM bookings ORDER BY id DESC LIMIT ?")
    .all(limit) as BookingRecord[];
}
