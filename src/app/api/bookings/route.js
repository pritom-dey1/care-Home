import { connectDB } from "@/lib/db";
import Booking from "@/models/Booking";
import { sendInvoiceEmail } from "@/lib/mail";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function POST(req) {
  const session = await getServerSession(authOptions);
  if (!session) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const data = await req.json();
  await connectDB();

  const booking = await Booking.create({
    userEmail: session.user.email,
    ...data,
  });

  await sendInvoiceEmail(session.user.email, booking);

  return Response.json({ success: true });
}
