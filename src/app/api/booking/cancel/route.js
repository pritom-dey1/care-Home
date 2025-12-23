import { connectDB } from "@/lib/db";
import Booking from "@/models/Booking";

export async function PATCH(req) {
  const { id } = await req.json();
  await connectDB();

  await Booking.findByIdAndUpdate(id, { status: "Cancelled" });
  return Response.json({ success: true });
}
