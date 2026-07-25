import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios.js";

const statusColor = {
  Booked: "bg-blue-100 text-blue-700",
  "Technician Assigned": "bg-indigo-100 text-indigo-700",
  "Diagnosis In Progress": "bg-amber-100 text-amber-700",
  "Repair In Progress": "bg-purple-100 text-purple-700",
  "Repair Completed": "bg-emerald-100 text-emerald-700",
  Delivered: "bg-emerald-100 text-emerald-700",
  Cancelled: "bg-red-100 text-red-700",
};

const RepairRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const { data } = await api.get("/repair/myrequests");
        setRequests(data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load repair bookings");
      } finally {
        setLoading(false);
      }
    };
    fetchRequests();
  }, []);

  if (loading) {
    return <div className="max-w-5xl mx-auto px-4 md:px-6 py-10 text-gray-500">Loading repair bookings...</div>;
  }

  if (error) {
    return <div className="max-w-5xl mx-auto px-4 md:px-6 py-10 text-red-500">{error}</div>;
  }

  if (requests.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 md:px-6 py-20 text-center text-gray-500">
        You haven't booked any repairs yet.{" "}
        <Link to="/repair" className="text-brand-orange font-semibold hover:underline">
          Book a repair
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-6 py-8">
      <h1 className="text-xl font-bold text-gray-800 mb-6">My Repair Bookings</h1>
      <div className="space-y-4">
        {requests.map((req) => (
          <Link
            key={req._id}
            to={`/repair/requests/${req._id}`}
            className="card p-5 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 block"
          >
            <div>
              <p className="font-semibold text-gray-800">
                {req.brand} {req.model}
              </p>
              <p className="text-sm text-gray-500">
                {req.issues.length} issue(s) · ₹{(req.finalCost ?? req.estimatedCost).toLocaleString("en-IN")}
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Booked on {new Date(req.createdAt).toLocaleDateString("en-IN")}
              </p>
            </div>
            <span
              className={`self-start sm:self-auto text-xs font-semibold px-3 py-1 rounded-full ${
                statusColor[req.status] || "bg-gray-100 text-gray-700"
              }`}
            >
              {req.status}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default RepairRequests;
