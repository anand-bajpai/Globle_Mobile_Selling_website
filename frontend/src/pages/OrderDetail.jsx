import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Smartphone, CheckCircle2 } from "lucide-react";
import api from "../api/axios.js";

const statusColor = {
  Pending: "bg-yellow-100 text-yellow-700",
  Confirmed: "bg-blue-100 text-blue-700",
  Shipped: "bg-indigo-100 text-indigo-700",
  "Out for Delivery": "bg-purple-100 text-purple-700",
  Delivered: "bg-emerald-100 text-emerald-700",
  Cancelled: "bg-red-100 text-red-700",
};

const steps = ["Confirmed", "Shipped", "Out for Delivery", "Delivered"];

const OrderDetail = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const { data } = await api.get(`/orders/${id}`);
        setOrder(data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load order");
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id]);

  if (loading) {
    return <div className="max-w-4xl mx-auto px-6 py-10 text-gray-500">Loading order...</div>;
  }

  if (error || !order) {
    return <div className="max-w-4xl mx-auto px-6 py-10 text-red-500">{error}</div>;
  }

  const currentStepIndex = steps.indexOf(order.status);

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-6 py-8 space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-xl font-bold text-gray-800">
            Order #{order._id.slice(-8).toUpperCase()}
          </h1>
          <p className="text-sm text-gray-500">
            Placed on {new Date(order.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
          </p>
        </div>
        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${statusColor[order.status] || "bg-gray-100 text-gray-700"}`}>
          {order.status}
        </span>
      </div>

      {order.status !== "Cancelled" && (
        <div className="card p-5">
          <div className="flex justify-between">
            {steps.map((step, i) => (
              <div key={step} className="flex-1 flex flex-col items-center relative">
                {i !== 0 && (
                  <div
                    className={`absolute top-3 right-1/2 w-full h-0.5 ${
                      i <= currentStepIndex ? "bg-brand-orange" : "bg-gray-200"
                    }`}
                  />
                )}
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center z-10 ${
                    i <= currentStepIndex ? "bg-brand-orange text-white" : "bg-gray-200 text-gray-400"
                  }`}
                >
                  <CheckCircle2 size={16} />
                </div>
                <span className="text-[11px] text-gray-500 mt-2 text-center">{step}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="card p-5">
        <h2 className="font-semibold text-gray-800 mb-4">Items</h2>
        <div className="space-y-3">
          {order.orderItems.map((item, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="w-14 h-14 bg-gray-50 rounded-lg flex items-center justify-center shrink-0">
                {item.image ? (
                  <img src={item.image} alt={item.name} className="max-h-full object-contain" />
                ) : (
                  <Smartphone size={24} className="text-gray-300" />
                )}
              </div>
              <div className="flex-1">
                <Link to={`/products/${item.product}`} className="text-sm font-medium text-gray-800 hover:text-brand-orange">
                  {item.name}
                </Link>
                <p className="text-xs text-gray-500">Qty: {item.qty}</p>
              </div>
              <span className="text-sm font-semibold">₹{(item.price * item.qty).toLocaleString("en-IN")}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card p-5">
          <h2 className="font-semibold text-gray-800 mb-3">Shipping Address</h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            {order.shippingAddress.fullName}<br />
            {order.shippingAddress.line1}
            {order.shippingAddress.line2 ? `, ${order.shippingAddress.line2}` : ""}<br />
            {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}<br />
            Phone: {order.shippingAddress.phone}
          </p>
        </div>

        <div className="card p-5">
          <h2 className="font-semibold text-gray-800 mb-3">Payment Summary</h2>
          <div className="space-y-1 text-sm text-gray-600">
            <div className="flex justify-between">
              <span>Payment Method</span>
              <span className="font-medium text-gray-800">{order.paymentMethod}</span>
            </div>
            <div className="flex justify-between">
              <span>Items</span>
              <span>₹{order.itemsPrice.toLocaleString("en-IN")}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>{order.shippingPrice === 0 ? "Free" : `₹${order.shippingPrice}`}</span>
            </div>
            <div className="flex justify-between font-bold text-gray-900 border-t pt-2 mt-2">
              <span>Total</span>
              <span>₹{order.totalPrice.toLocaleString("en-IN")}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
