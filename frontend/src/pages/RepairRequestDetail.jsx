import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Wrench, CheckCircle2 } from "lucide-react";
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

const steps = [
  "Booked",
  "Technician Assigned",
  "Diagnosis In Progress",
  "Repair In Progress",
  "Repair Completed",
  "Delivered",
];

const RepairRequestDetail = () => {
  const { id } = useParams();
  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRequest = async () => {
      try {
        const { data } = await api.get(`/repair/${id}`);
        setRequest(data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load repair booking");
      } finally {
        setLoading(false);
      }
    };
    fetchRequest();
  }, [id]);

  if (loading) {
    return <div className="max-w-4xl mx-auto px-4 md:px-6 py-10 text-gray-500">Loading repair booking...</div>;
  }

  if (error || !request) {
    return <div className="max-w-4xl mx-auto px-4 md:px-6 py-10 text-red-500">{error}</div>;
  }

  const currentStepIndex = steps.indexOf(request.status);

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-6 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3">
        <div>
          <h1 className="text-xl font-bold text-gray-800">
            Repair Booking #{request._id.slice(-8).toUpperCase()}
          </h1>
          <p className="text-sm text-gray-500">
            Booked on{" "}
            {new Date(request.createdAt).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>
        <span
          className={`self-start text-xs font-semibold px-3 py-1 rounded-full ${
            statusColor[request.status] || "bg-gray-100 text-gray-700"
          }`}
        >
          {request.status}
        </span>
      </div>

      {request.status !== "Cancelled" && currentStepIndex >= 0 && (
        <div className="card p-4 sm:p-5 overflow-x-auto">
          <div className="flex justify-between min-w-[600px] sm:min-w-0">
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
                <span className="text-[10px] sm:text-[11px] text-gray-500 mt-2 text-center px-1">{step}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card p-5">
          <h2 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <Wrench size={18} className="text-brand-orange" /> Device & Issues
          </h2>
          <p className="text-sm text-gray-600 mb-2">
            {request.brand} {request.model}
          </p>
          <ul className="text-sm text-gray-600 space-y-1">
            {request.issues.map((issue) => (
              <li key={issue.id} className="flex justify-between">
                <span>{issue.label}</span>
                <span>₹{issue.baseCost.toLocaleString("en-IN")}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="card p-5">
          <h2 className="font-semibold text-gray-800 mb-3">Cost</h2>
          <p className="text-2xl font-bold text-gray-900">
            ₹{(request.finalCost ?? request.estimatedCost).toLocaleString("en-IN")}
          </p>
          <p className="text-xs text-gray-400 mt-1">
            {request.finalCost ? "Final cost after diagnosis" : "Estimated cost, subject to diagnosis"}
          </p>
        </div>

        <div className="card p-5">
          <h2 className="font-semibold text-gray-800 mb-3">Service Details</h2>
          <p className="text-sm text-gray-600">Service Type: {request.serviceType}</p>
          {request.bookingDate && (
            <p className="text-sm text-gray-600 mt-1">
              Slot: {request.bookingDate} · {request.bookingSlot}
            </p>
          )}
        </div>

        {request.address && (
          <div className="card p-5">
            <h2 className="font-semibold text-gray-800 mb-3">Pickup Address</h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              {request.address.fullName}
              <br />
              {request.address.line1}
              {request.address.line2 ? `, ${request.address.line2}` : ""}
              <br />
              {request.address.city}, {request.address.state} - {request.address.pincode}
              <br />
              Phone: {request.address.phone}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RepairRequestDetail;
