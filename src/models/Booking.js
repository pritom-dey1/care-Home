import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  userEmail: String,
  serviceId: String,
  serviceName: String,
  duration: Number,
  location: String,
  totalCost: Number,
  status: {
    type: String,
    default: "Pending",
  },
}, { timestamps: true });

export default mongoose.models.Booking || mongoose.model("Booking", bookingSchema);
