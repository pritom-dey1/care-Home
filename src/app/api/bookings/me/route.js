import { connectDB } from "@/lib/db";
import Booking from "@/models/Booking";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) return Response.json([]);

  await connectDB();
  const bookings = await Booking.find({ userEmail: session.user.email });

  return Response.json(bookings);
}
