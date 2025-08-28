import mongoose from "mongoose";

const PropertySchema = new mongoose.Schema(
  {
    typeOfProperty: { type: String, required: true },
    floor: { type: String },
    flatNumber: { type: String },
    locality: { type: String },
    city: { type: String, required: true },
    landmark: { type: String },
    district: { type: String },
    state: { type: String },
    country: { type: String, default: "India" },
    description: { type: String },
    cost: { type: Number, required: true },
    costType: { type: String, enum: ["hourly", "daily", "monthly"], default: "monthly" },
    imageUrls: [{ type: String }], // Cloudinary URLs (max 3 client-enforced)
    userId: { type: String, required: true }, // To track owner
  },
  { timestamps: true }
);

export default mongoose.models.Property || mongoose.model("Property", PropertySchema);
