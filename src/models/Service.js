import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema({
  name: String,
  description: String,
  rate: Number,
  image: String,
});

export default mongoose.models.Service || mongoose.model("Service", serviceSchema);
