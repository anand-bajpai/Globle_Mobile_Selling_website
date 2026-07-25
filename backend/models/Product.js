import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: String,
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: String,
  },
  { timestamps: true }
);

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    brand: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ["New Mobiles", "Refurbished Mobiles"],
    },
    description: { type: String, required: true },
    images: [{ type: String }],
    condition: {
      type: String,
      enum: ["New", "Used - Excellent", "Used - Good", "Used - Fair"],
      default: "New",
    },
    variants: [
      {
        storage: String,
        color: String,
        price: Number,
        mrp: Number,
        stock: { type: Number, default: 0 },
      },
    ],
    price: { type: Number, required: true },
    mrp: { type: Number, required: true },
    stock: { type: Number, required: true, default: 0 },
    warranty: { type: String, default: "1 Year Warranty" },
    noCostEmiAvailable: { type: Boolean, default: false },
    emiStartingFrom: { type: Number },
    specifications: { type: Map, of: String },
    rating: { type: Number, default: 0 },
    numReviews: { type: Number, default: 0 },
    reviews: [reviewSchema],
    isFeaturedDeal: { type: Boolean, default: false },
    isNewLaunch: { type: Boolean, default: false },
  },
  { timestamps: true }
);

productSchema.virtual("discountPercent").get(function () {
  if (!this.mrp || this.mrp <= this.price) return 0;
  return Math.round(((this.mrp - this.price) / this.mrp) * 100);
});
productSchema.set("toJSON", { virtuals: true });
productSchema.set("toObject", { virtuals: true });

productSchema.index({ name: "text", brand: "text", description: "text" });

const Product = mongoose.model("Product", productSchema);
export default Product;
