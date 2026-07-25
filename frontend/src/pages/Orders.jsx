import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios.js";

const statusColor = {
  Pending: "bg-yellow-100 text-yellow-700",
  Confirmed: "bg-blue-100 text-blue-700",
  Shipped: "bg-indigo-100 text-indigo-700",
  "Out for Delivery": "bg-purple-100 text-purple-700",
  Delivered: "bg-emerald-100 text-emerald-700",
  Cancelled: "bg-red-100 text-red-700",
};

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await api.get("/orders/myorders");
        setOrders(data);
      } catch (error) {
        console.error("Failed to load orders", error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) {
    return <div className="max-w-5xl mx-auto px-6 py-10 text-gray-500">Loading orders...</div>;
  }

  if (orders.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center text-gray-500">
        You haven't placed any orders yet.{" "}
        <Link to="/products" className="text-brand-orange font-semibold hover:underline">
          Start shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-6 py-8">
      <h1 className="text-xl font-bold text-gray-800 mb-6">My Orders</h1>
      <div className="space-y-4">
        {orders.map((order) => (
          <Link key={order._id} to={`/orders/${order._id}`} className="card p-5 flex justify-between items-center block">
            <div>
              <p className="font-semibold text-gray-800">Order #{order._id.slice(-8).toUpperCase()}</p>
              <p className="text-sm text-gray-500">
                {order.orderItems.length} item(s) · ₹{order.totalPrice.toLocaleString("en-IN")}
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Placed on {new Date(order.createdAt).toLocaleDateString("en-IN")}
              </p>
            </div>
            <span className={`text-xs font-semibold px-3 py-1 rounded-full ${statusColor[order.status] || "bg-gray-100 text-gray-700"}`}>
              {order.status}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Orders;
