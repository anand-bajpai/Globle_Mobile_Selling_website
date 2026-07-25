import { Link } from "react-router-dom";
import { Star, Smartphone, ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const discount =
    product.mrp > product.price
      ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
      : 0;

  return (
    <div className="card relative flex flex-col overflow-hidden group">
      {discount > 0 && (
        <span className="absolute top-2 left-2 z-10 bg-brand-orange text-white text-[11px] font-bold px-2 py-0.5 rounded-md shadow-soft">
          {discount}% OFF
        </span>
      )}
      <Link
        to={`/products/${product._id}`}
        className="block bg-surface aspect-square flex items-center justify-center p-6 overflow-hidden"
      >
        {product.images?.[0] ? (
          <img
            src={product.images[0]}
            alt={product.name}
            className="max-h-full object-contain transition-transform duration-500 ease-premium group-hover:scale-[1.08]"
          />
        ) : (
          <Smartphone size={64} className="text-gray-300" />
        )}
      </Link>
      <div className="p-3 flex flex-col gap-1 flex-1">
        <Link to={`/products/${product._id}`} className="font-semibold text-sm text-ink line-clamp-1 hover:text-brand-orange transition-colors">
          {product.name}
        </Link>
        <p className="text-xs text-gray-500 line-clamp-1">
          {product.condition !== "New" ? product.condition : product.description}
        </p>
        <div className="flex items-center gap-1 text-xs">
          <span className="flex items-center gap-0.5 text-amber-500 font-semibold">
            <Star size={12} fill="currentColor" /> {product.rating?.toFixed(1) || "New"}
          </span>
          {product.numReviews > 0 && (
            <span className="text-gray-400">({product.numReviews})</span>
          )}
        </div>
        <div className="mt-1 flex items-baseline gap-2">
          <span className="text-base font-bold text-ink font-display">
            ₹{product.price?.toLocaleString("en-IN")}
          </span>
          {discount > 0 && (
            <span className="text-xs text-gray-400 line-through">
              ₹{product.mrp?.toLocaleString("en-IN")}
            </span>
          )}
        </div>
        {product.noCostEmiAvailable && (
          <p className="text-[11px] text-trust font-medium">
            No Cost EMI from ₹{product.emiStartingFrom?.toLocaleString("en-IN")}/m
          </p>
        )}
        <button
          onClick={() => addToCart(product, 1)}
          className="btn-primary mt-2 w-full py-2 text-sm flex items-center justify-center gap-1.5"
        >
          <ShoppingCart size={15} /> Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
