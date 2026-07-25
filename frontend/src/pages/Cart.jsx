import { Link, useNavigate } from "react-router-dom";
import { Trash2, ShoppingCart, Smartphone } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const Cart = () => {
  const { cartItems, removeFromCart, updateQty, totalPrice } = useCart();
  const { userInfo } = useAuth();
  const navigate = useNavigate();

  const shipping = totalPrice > 1000 || totalPrice === 0 ? 0 : 99;

  const handleCheckout = () => {
    if (!userInfo) {
      navigate("/login?redirect=/checkout");
      return;
    }
    navigate("/checkout");
  };

  if (cartItems.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center">
        <ShoppingCart size={56} className="mx-auto text-gray-300 mb-4" />
        <h2 className="text-xl font-bold text-gray-700">Your cart is empty</h2>
        <p className="text-gray-500 mt-2">Looks like you haven't added anything yet.</p>
        <Link to="/products" className="btn-primary inline-block mt-6 px-6 py-3">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 grid md:grid-cols-3 gap-6">
      <div className="md:col-span-2 space-y-4">
        <h1 className="text-xl font-bold text-gray-800">Shopping Cart ({cartItems.length})</h1>
        {cartItems.map((item) => (
          <div key={item._id} className="card flex items-center gap-3 sm:gap-4 p-3 sm:p-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-50 rounded-lg flex items-center justify-center shrink-0">
              {item.image ? (
                <img src={item.image} alt={item.name} className="max-h-full object-contain" />
              ) : (
                <Smartphone size={28} className="text-gray-300" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <Link
                to={`/products/${item._id}`}
                className="font-semibold text-gray-800 hover:text-brand-orange line-clamp-1 text-sm sm:text-base"
              >
                {item.name}
              </Link>
              <p className="text-brand-orange font-bold mt-1 text-sm sm:text-base">
                ₹{item.price?.toLocaleString("en-IN")}
              </p>
              <div className="flex items-center border rounded-lg w-fit mt-2">
                <button
                  onClick={() => updateQty(item._id, item.qty - 1)}
                  className="w-9 h-9 min-w-[36px] flex items-center justify-center text-gray-600 hover:bg-gray-50"
                >
                  −
                </button>
                <span className="px-3 text-sm">{item.qty}</span>
                <button
                  onClick={() => updateQty(item._id, item.qty + 1)}
                  className="w-9 h-9 min-w-[36px] flex items-center justify-center text-gray-600 hover:bg-gray-50"
                >
                  +
                </button>
              </div>
            </div>
            <button
              onClick={() => removeFromCart(item._id)}
              className="text-gray-400 hover:text-red-500 w-11 h-11 min-w-[44px] flex items-center justify-center shrink-0"
            >
              <Trash2 size={20} />
            </button>
          </div>
        ))}
      </div>

      <div className="card p-6 h-fit">
        <h2 className="font-bold text-gray-800 mb-4">Order Summary</h2>
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Subtotal</span>
          <span>₹{totalPrice.toLocaleString("en-IN")}</span>
        </div>
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Shipping</span>
          <span>{shipping === 0 ? "Free" : `₹${shipping}`}</span>
        </div>
        <div className="border-t my-3" />
        <div className="flex justify-between font-bold text-gray-900 mb-6">
          <span>Total</span>
          <span>₹{(totalPrice + shipping).toLocaleString("en-IN")}</span>
        </div>
        <button onClick={handleCheckout} className="btn-primary w-full py-3 min-h-[44px]">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;
