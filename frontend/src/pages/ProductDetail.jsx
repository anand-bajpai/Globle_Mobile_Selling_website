import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Star, Smartphone, ShieldCheck, RotateCcw } from "lucide-react";
import api from "../api/axios.js";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { userInfo } = useAuth();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const loadProduct = async () => {
    setLoading(true);
    try {
      const { data } = await api.get(`/products/${id}`);
      setProduct(data);
    } catch (err) {
      setError("Product not found");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProduct();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product, qty);
  };

  const handleBuyNow = () => {
    addToCart(product, qty);
    navigate("/cart");
  };

  const submitReview = async (e) => {
    e.preventDefault();
    if (!userInfo) {
      navigate("/login");
      return;
    }
    setSubmitting(true);
    try {
      await api.post(`/products/${id}/reviews`, reviewForm);
      setReviewForm({ rating: 5, comment: "" });
      loadProduct();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to submit review");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="max-w-7xl mx-auto px-6 py-10 text-gray-500">Loading product...</div>;
  }

  if (!product) {
    return <div className="max-w-7xl mx-auto px-6 py-10 text-red-500">{error}</div>;
  }

  const discount =
    product.mrp > product.price
      ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
      : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
      <div className="grid md:grid-cols-2 gap-10">
        <div className="card aspect-square flex items-center justify-center p-10">
          {product.images?.[0] ? (
            <img src={product.images[0]} alt={product.name} className="max-h-full object-contain" />
          ) : (
            <Smartphone size={120} className="text-gray-300" />
          )}
        </div>

        <div>
          <p className="text-sm text-brand-orange font-semibold">{product.brand}</p>
          <h1 className="text-2xl font-bold text-gray-900 mt-1">{product.name}</h1>

          <div className="flex items-center gap-2 mt-2">
            <span className="flex items-center gap-1 bg-emerald-500 text-white text-xs font-semibold px-2 py-0.5 rounded">
              <Star size={12} fill="currentColor" /> {product.rating?.toFixed(1) || "New"}
            </span>
            <span className="text-sm text-gray-500">{product.numReviews} reviews</span>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <span className="text-3xl font-extrabold text-gray-900">
              ₹{product.price?.toLocaleString("en-IN")}
            </span>
            {discount > 0 && (
              <>
                <span className="text-lg text-gray-400 line-through">
                  ₹{product.mrp?.toLocaleString("en-IN")}
                </span>
                <span className="text-sm font-semibold text-emerald-600">{discount}% off</span>
              </>
            )}
          </div>

          {product.noCostEmiAvailable && (
            <p className="text-sm text-emerald-600 mt-1">
              No Cost EMI from ₹{product.emiStartingFrom?.toLocaleString("en-IN")}/month
            </p>
          )}

          <p className="text-gray-600 mt-4 leading-relaxed">{product.description}</p>

          {product.specifications && Object.keys(product.specifications).length > 0 && (
            <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
              {Object.entries(product.specifications).map(([key, value]) => (
                <div key={key} className="flex justify-between border-b border-gray-100 py-1">
                  <span className="text-gray-500">{key}</span>
                  <span className="font-medium text-gray-800">{value}</span>
                </div>
              ))}
            </div>
          )}

          <div className="flex items-center gap-3 mt-6">
            <div className="flex items-center border rounded-lg">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="px-3 py-2 text-gray-600 hover:bg-gray-50"
              >
                −
              </button>
              <span className="px-4 text-sm font-medium">{qty}</span>
              <button
                onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                className="px-3 py-2 text-gray-600 hover:bg-gray-50"
              >
                +
              </button>
            </div>
            <span className="text-xs text-gray-500">{product.stock} in stock</span>
          </div>

          <div className="flex gap-3 mt-4">
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="flex-1 border-2 border-brand-orange text-brand-orange font-semibold py-3 rounded-lg hover:bg-orange-50 disabled:opacity-50"
            >
              Add to Cart
            </button>
            <button
              onClick={handleBuyNow}
              disabled={product.stock === 0}
              className="flex-1 btn-primary py-3 disabled:opacity-50"
            >
              Buy Now
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-6 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <ShieldCheck size={14} className="text-brand-orange" /> {product.warranty}
            </span>
            <span className="flex items-center gap-1">
              <RotateCcw size={14} className="text-brand-orange" /> 7 Days Return
            </span>
          </div>
        </div>
      </div>

      {/* reviews */}
      <div className="mt-12 grid md:grid-cols-2 gap-10">
        <div>
          <h2 className="text-lg font-bold text-gray-800 mb-4">Customer Reviews</h2>
          {product.reviews?.length === 0 ? (
            <p className="text-sm text-gray-500">No reviews yet. Be the first to review!</p>
          ) : (
            <div className="space-y-4">
              {product.reviews.map((r) => (
                <div key={r._id} className="card p-4">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm text-gray-800">{r.name}</span>
                    <span className="flex items-center gap-0.5 text-amber-500 text-xs">
                      <Star size={12} fill="currentColor" /> {r.rating}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{r.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <h2 className="text-lg font-bold text-gray-800 mb-4">Write a Review</h2>
          <form onSubmit={submitReview} className="card p-4 space-y-3">
            <select
              value={reviewForm.rating}
              onChange={(e) => setReviewForm({ ...reviewForm, rating: e.target.value })}
              className="border rounded-lg px-3 py-2 text-sm w-full"
            >
              {[5, 4, 3, 2, 1].map((r) => (
                <option key={r} value={r}>
                  {r} Star{r > 1 ? "s" : ""}
                </option>
              ))}
            </select>
            <textarea
              value={reviewForm.comment}
              onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
              placeholder="Share your experience..."
              className="border rounded-lg px-3 py-2 text-sm w-full h-24"
              required
            />
            {error && <p className="text-red-500 text-xs">{error}</p>}
            <button type="submit" disabled={submitting} className="btn-primary px-5 py-2 text-sm">
              {submitting ? "Submitting..." : "Submit Review"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
