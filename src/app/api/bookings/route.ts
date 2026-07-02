import { NextRequest, NextResponse } from "next/server";
import { createBooking } from "@/lib/bookings";

type BookingRequestBody = {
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

export async function POST(request: NextRequest) {
  const body = (await request.json()) as BookingRequestBody;

  if (!body.itemSlug || !body.name || !body.email || !body.preferredDate) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const { reference } = createBooking({
    type: body.type,
    itemSlug: body.itemSlug,
    itemTitle: body.itemTitle,
    name: body.name,
    email: body.email,
    preferredDate: body.preferredDate,
    participants: body.participants,
    notes: body.notes ?? "",
    estimatedTotal: body.estimatedTotal,
  });

  return NextResponse.json({ reference });
}
