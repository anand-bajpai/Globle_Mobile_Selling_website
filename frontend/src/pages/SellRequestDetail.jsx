import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Smartphone, CheckCircle2 } from "lucide-react";
import api from "../api/axios.js";

const statusColor = {
  "Quote Generated": "bg-blue-100 text-blue-700",
  "Pickup Scheduled": "bg-indigo-100 text-indigo-700",
  "Picked Up": "bg-purple-100 text-purple-700",
  "Inspection In Progress": "bg-amber-100 text-amber-700",
  "Payment Completed": "bg-emerald-100 text-emerald-700",
  Rejected: "bg-red-100 text-red-700",
  Cancelled: "bg-red-100 text-red-700",
};

const steps = ["Quote Generated", "Pickup Scheduled", "Picked Up", "Inspection In Progress", "Payment Completed"];

const SellRequestDetail = () => {
  const { id } = useParams();
  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRequest = async () => {
      try {
        const { data } = await api.get(`/sell/${id}`);
        setRequest(data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load sell request");
      } finally {
        setLoading(false);
      }
    };
    fetchRequest();
  }, [id]);

  if (loading) {
    return <div className="max-w-4xl mx-auto px-4 md:px-6 py-10 text-gray-500">Loading sell request...</div>;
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
            Sell Request #{request._id.slice(-8).toUpperCase()}
          </h1>
          <p className="text-sm text-gray-500">
            Submitted on{" "}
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

      {currentStepIndex >= 0 && (
        <div className="card p-4 sm:p-5 overflow-x-auto">
          <div className="flex justify-between min-w-[500px] sm:min-w-0">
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
            <Smartphone size={18} className="text-brand-orange" /> Device Details
          </h2>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>Brand: {request.brand}</li>
            <li>Model: {request.model}</li>
            {request.storage && <li>Storage: {request.storage}</li>}
            {request.color && <li>Color: {request.color}</li>}
            <li>IMEI: {request.imei}</li>
          </ul>
        </div>

        <div className="card p-5">
          <h2 className="font-semibold text-gray-800 mb-3">Quote</h2>
          <p className="text-2xl font-bold text-gray-900">
            ₹{(request.finalQuote ?? request.estimatedQuote).toLocaleString("en-IN")}
          </p>
          <p className="text-xs text-gray-400 mt-1">
            {request.finalQuote ? "Final quote after inspection" : "Estimated quote, subject to inspection"}
          </p>
        </div>

        {request.pickupAddress && (
          <div className="card p-5">
            <h2 className="font-semibold text-gray-800 mb-3">Pickup Details</h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              {request.pickupAddress.fullName}
              <br />
              {request.pickupAddress.line1}
              {request.pickupAddress.line2 ? `, ${request.pickupAddress.line2}` : ""}
              <br />
              {request.pickupAddress.city}, {request.pickupAddress.state} - {request.pickupAddress.pincode}
              <br />
              Phone: {request.pickupAddress.phone}
            </p>
            {request.pickupDate && (
              <p className="text-sm text-gray-600 mt-2">
                Slot: {request.pickupDate} · {request.pickupSlot}
              </p>
            )}
          </div>
        )}

        <div className="card p-5">
          <h2 className="font-semibold text-gray-800 mb-3">Condition Assessment</h2>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>Screen: {request.conditionAssessment.screen}</li>
            <li>Body: {request.conditionAssessment.body}</li>
            <li>Battery Health: {request.conditionAssessment.batteryHealth}</li>
            <li>Functional: {request.conditionAssessment.functional}</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SellRequestDetail;
