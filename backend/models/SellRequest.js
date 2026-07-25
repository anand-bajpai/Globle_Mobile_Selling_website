import mongoose from "mongoose";

const sellRequestSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

    // Device Details
    brand: { type: String, required: true, trim: true },
    model: { type: String, required: true, trim: true },
    storage: { type: String, trim: true },
    color: { type: String, trim: true },

    // IMEI
    imei: {
      type: String,
      required: true,
      trim: true,
      match: [/^\d{15}$/, "IMEI must be exactly 15 digits"],
    },

    // Condition Assessment
    conditionAssessment: {
      screen: { type: String, enum: ["flawless", "minorScratches", "cracked"], required: true },
      body: { type: String, enum: ["flawless", "minorScratches", "dented"], required: true },
      batteryHealth: {
        type: String,
        enum: ["above90", "between70And90", "below70"],
        required: true,
      },
      functional: {
        type: String,
        enum: ["allWorking", "minorIssues", "majorIssues"],
        required: true,
      },
    },

    // Photo Upload
    photos: [{ type: String }],

    // Instant Quote
    baseValue: { type: Number, required: true, default: 0 },
    estimatedQuote: { type: Number, required: true, default: 0 },
    finalQuote: { type: Number },

    // Pickup Scheduling
    pickupAddress: {
      fullName: String,
      phone: String,
      line1: String,
      line2: String,
      city: String,
      state: String,
      pincode: String,
    },
    pickupDate: { type: String },
    pickupSlot: { type: String },

    // Sell Request Tracking
    status: {
      type: String,
      enum: [
        "Quote Generated",
        "Pickup Scheduled",
        "Picked Up",
        "Inspection In Progress",
        "Payment Completed",
        "Rejected",
        "Cancelled",
      ],
      default: "Quote Generated",
    },
  },
  { timestamps: true }
);

const SellRequest = mongoose.model("SellRequest", sellRequestSchema);
export default SellRequest;
