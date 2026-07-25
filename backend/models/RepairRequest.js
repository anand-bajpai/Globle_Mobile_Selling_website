import mongoose from "mongoose";

const repairRequestSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

    // Brand & Model
    brand: { type: String, required: true, trim: true },
    model: { type: String, required: true, trim: true },

    // Issue Selection
    issues: [
      {
        id: String,
        label: String,
        baseCost: Number,
      },
    ],

    // Repair Cost Estimate
    estimatedCost: { type: Number, required: true, default: 0 },
    finalCost: { type: Number },

    // Booking
    serviceType: { type: String, enum: ["Doorstep Pickup", "Store Drop-off"], required: true },
    address: {
      fullName: String,
      phone: String,
      line1: String,
      line2: String,
      city: String,
      state: String,
      pincode: String,
    },
    bookingDate: { type: String },
    bookingSlot: { type: String },

    // Repair Tracking
    status: {
      type: String,
      enum: [
        "Booked",
        "Technician Assigned",
        "Diagnosis In Progress",
        "Repair In Progress",
        "Repair Completed",
        "Delivered",
        "Cancelled",
      ],
      default: "Booked",
    },
  },
  { timestamps: true }
);

const RepairRequest = mongoose.model("RepairRequest", repairRequestSchema);
export default RepairRequest;
