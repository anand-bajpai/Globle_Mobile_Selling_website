import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios.js";
import { useCart } from "../context/CartContext.jsx";

const Checkout = () => {
  const { cartItems, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [address, setAddress] = useState({
    fullName: "",
    phone: "",
    line1: "",
    line2: "",
    city: "",
    state: "",
    pincode: "",
  });
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const shipping = totalPrice > 1000 ? 0 : 99;

  const handleChange = (e) => setAddress({ ...address, [e.target.name]: e.target.value });

  const placeOrder = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const orderItems = cartItems.map((item) => ({
        product: item._id,
        name: item.name,
        image: item.image,
        price: item.price,
        qty: item.qty,
      }));

      const { data } = await api.post("/orders", {
        orderItems,
        shippingAddress: address,
        paymentMethod,
      });

      clearCart();
      navigate(`/orders/${data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to place order");
    } finally {
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center text-gray-500">
        Your cart is empty. Add some products before checking out.
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-8 grid md:grid-cols-3 gap-6">
      <form onSubmit={placeOrder} className="md:col-span-2 card p-6 space-y-4">
        <h1 className="text-xl font-bold text-gray-800 mb-2">Shipping Address</h1>
        <div className="grid grid-cols-2 gap-4">
          <input
            name="fullName"
            value={address.fullName}
            onChange={handleChange}
            required
            placeholder="Full Name"
            className="border rounded-lg px-3 py-2 col-span-2"
          />
          <input
            name="phone"
            value={address.phone}
            onChange={handleChange}
            required
            placeholder="Phone Number"
            className="border rounded-lg px-3 py-2 col-span-2"
          />
          <input
            name="line1"
            value={address.line1}
            onChange={handleChange}
            required
            placeholder="Address Line 1"
            className="border rounded-lg px-3 py-2 col-span-2"
          />
          <input
            name="line2"
            value={address.line2}
            onChange={handleChange}
            placeholder="Address Line 2 (optional)"
            className="border rounded-lg px-3 py-2 col-span-2"
          />
          <input
            name="city"
            value={address.city}
            onChange={handleChange}
            required
            placeholder="City"
            className="border rounded-lg px-3 py-2"
          />
          <input
            name="state"
            value={address.state}
            onChange={handleChange}
            required
            placeholder="State"
            className="border rounded-lg px-3 py-2"
          />
          <input
            name="pincode"
            value={address.pincode}
            onChange={handleChange}
            required
            placeholder="Pincode"
            className="border rounded-lg px-3 py-2 col-span-2"
          />
        </div>

        <h2 className="font-semibold text-gray-800 mt-6 mb-2">Payment Method</h2>
        <div className="grid grid-cols-2 gap-3">
          {["COD", "UPI", "Card", "NetBanking"].map((method) => (
            <label
              key={method}
              className={`border rounded-lg px-4 py-3 text-sm cursor-pointer flex items-center gap-2 ${
                paymentMethod === method ? "border-brand-orange bg-orange-50" : "border-gray-200"
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                value={method}
                checked={paymentMethod === method}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              {method === "COD" ? "Cash on Delivery" : method}
            </label>
          ))}
        </div>

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button type="submit" disabled={loading} className="btn-primary w-full py-3 mt-4">
          {loading ? "Placing order..." : "Place Order"}
        </button>
      </form>

      <div className="card p-6 h-fit">
        <h2 className="font-bold text-gray-800 mb-4">Order Summary</h2>
        <div className="space-y-2 mb-4 max-h-64 overflow-y-auto">
          {cartItems.map((item) => (
            <div key={item._id} className="flex justify-between text-sm">
              <span className="text-gray-600">
                {item.name} × {item.qty}
              </span>
              <span className="font-medium">₹{(item.price * item.qty).toLocaleString("en-IN")}</span>
            </div>
          ))}
        </div>
        <div className="border-t pt-3 flex justify-between text-sm text-gray-600 mb-1">
          <span>Subtotal</span>
          <span>₹{totalPrice.toLocaleString("en-IN")}</span>
        </div>
        <div className="flex justify-between text-sm text-gray-600 mb-3">
          <span>Shipping</span>
          <span>{shipping === 0 ? "Free" : `₹${shipping}`}</span>
        </div>
        <div className="border-t pt-3 flex justify-between font-bold text-gray-900">
          <span>Total</span>
          <span>₹{(totalPrice + shipping).toLocaleString("en-IN")}</span>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
