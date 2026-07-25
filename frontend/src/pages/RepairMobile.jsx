import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Wrench, CheckCircle2 } from "lucide-react";
import api from "../api/axios.js";

const steps = ["Brand & Model", "Issue Selection", "Cost Estimate", "Booking"];

const RepairMobile = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [catalog, setCatalog] = useState({ brands: [], modelsByBrand: {}, issues: [], timeSlots: [] });

  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [selectedIssueIds, setSelectedIssueIds] = useState([]);
  const [estimate, setEstimate] = useState(null);

  const [serviceType, setServiceType] = useState("Doorstep Pickup");
  const [address, setAddress] = useState({
    fullName: "",
    phone: "",
    line1: "",
    line2: "",
    city: "",
    state: "",
    pincode: "",
  });
  const [bookingDate, setBookingDate] = useState("");
  const [bookingSlot, setBookingSlot] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchCatalog = async () => {
      try {
        const { data } = await api.get("/repair/catalog");
        setCatalog(data);
      } catch (err) {
        console.error("Failed to load catalog", err);
      }
    };
    fetchCatalog();
  }, []);

  const modelsForBrand = brand ? catalog.modelsByBrand[brand] || [] : [];

  const toggleIssue = (id) => {
    setSelectedIssueIds((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
  };

  const fetchEstimate = async () => {
    setError("");
    setLoading(true);
    try {
      const { data } = await api.post("/repair/estimate", { issueIds: selectedIssueIds });
      setEstimate(data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to calculate estimate");
    } finally {
      setLoading(false);
    }
  };

  const goNext = async () => {
    setError("");
    if (step === 0 && (!brand || !model)) {
      setError("Please select a brand and model.");
      return;
    }
    if (step === 1 && selectedIssueIds.length === 0) {
      setError("Please select at least one issue.");
      return;
    }
    if (step === 1) {
      await fetchEstimate();
    }
    setStep((s) => Math.min(s + 1, steps.length - 1));
  };

  const goBack = () => {
    setError("");
    setStep((s) => Math.max(s - 1, 0));
  };

  const submitRepairRequest = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await api.post("/repair", {
        brand,
        model,
        issueIds: selectedIssueIds,
        serviceType,
        address: serviceType === "Doorstep Pickup" ? address : undefined,
        bookingDate,
        bookingSlot,
      });
      navigate(`/repair/requests/${data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to book repair. Please log in and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-6 py-6 md:py-8">
      <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-1">Repair Your Mobile</h1>
      <p className="text-sm text-gray-500 mb-6">Genuine parts, doorstep service, transparent pricing.</p>

      {/* Stepper */}
      <div className="flex items-center overflow-x-auto gap-1 mb-6 -mx-1 px-1">
        {steps.map((label, i) => (
          <div key={label} className="flex items-center shrink-0">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 ${
                i < step
                  ? "bg-brand-orange text-white"
                  : i === step
                  ? "border-2 border-brand-orange text-brand-orange"
                  : "bg-gray-100 text-gray-400"
              }`}
            >
              {i < step ? <CheckCircle2 size={16} /> : i + 1}
            </div>
            <span className="text-[11px] sm:text-xs text-gray-500 ml-1.5 mr-2 whitespace-nowrap">{label}</span>
            {i < steps.length - 1 && <div className="w-4 sm:w-8 h-0.5 bg-gray-200 shrink-0" />}
          </div>
        ))}
      </div>

      <div className="card p-4 sm:p-6">
        {/* Step 0: Brand & Model */}
        {step === 0 && (
          <div className="space-y-4">
            <h2 className="font-semibold text-gray-800">Select Your Phone</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="col-span-1 sm:col-span-2">
                <label className="block text-sm text-gray-600 mb-1">Brand</label>
                <select
                  value={brand}
                  onChange={(e) => {
                    setBrand(e.target.value);
                    setModel("");
                  }}
                  className="w-full border rounded-lg px-3 py-3 min-h-[44px] text-sm"
                >
                  <option value="">Select brand</option>
                  {catalog.brands.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-span-1 sm:col-span-2">
                <label className="block text-sm text-gray-600 mb-1">Model</label>
                <select
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  disabled={!brand}
                  className="w-full border rounded-lg px-3 py-3 min-h-[44px] text-sm disabled:bg-gray-50"
                >
                  <option value="">Select model</option>
                  {modelsForBrand.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Step 1: Issue Selection */}
        {step === 1 && (
          <div className="space-y-4">
            <h2 className="font-semibold text-gray-800">What's wrong with your phone?</h2>
            <p className="text-xs text-gray-500">Select all that apply.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {catalog.issues.map((issue) => (
                <label
                  key={issue.id}
                  className={`border rounded-lg px-3 py-3 min-h-[44px] flex items-center justify-between gap-2 text-sm cursor-pointer ${
                    selectedIssueIds.includes(issue.id) ? "border-brand-orange bg-orange-50" : "border-gray-200"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selectedIssueIds.includes(issue.id)}
                      onChange={() => toggleIssue(issue.id)}
                      className="shrink-0"
                    />
                    {issue.label}
                  </span>
                  <span className="text-xs text-gray-400 shrink-0">from ₹{issue.baseCost}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Cost Estimate */}
        {step === 2 && (
          <div className="space-y-4 py-4">
            <h2 className="font-semibold text-gray-800 text-center">Repair Cost Estimate</h2>
            {loading ? (
              <p className="text-sm text-gray-500 text-center">Calculating your estimate...</p>
            ) : estimate ? (
              <>
                <div className="flex flex-col items-center gap-1">
                  <Wrench size={36} className="text-brand-orange" />
                  <p className="text-3xl font-bold text-gray-900">
                    ₹{estimate.estimatedCost.toLocaleString("en-IN")}
                  </p>
                </div>
                <div className="max-w-sm mx-auto space-y-1 mt-4">
                  {estimate.issues.map((issue) => (
                    <div key={issue.id} className="flex justify-between text-sm text-gray-600">
                      <span>{issue.label}</span>
                      <span>₹{issue.baseCost.toLocaleString("en-IN")}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-gray-500 text-center max-w-sm mx-auto">
                  Final cost may vary slightly after technician diagnosis.
                </p>
              </>
            ) : (
              <p className="text-sm text-gray-500 text-center">
                We couldn't calculate an estimate. Please go back and try again.
              </p>
            )}
          </div>
        )}

        {/* Step 3: Booking */}
        {step === 3 && (
          <form onSubmit={submitRepairRequest} className="space-y-4">
            <h2 className="font-semibold text-gray-800">Book Your Repair</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {["Doorstep Pickup", "Store Drop-off"].map((type) => (
                <label
                  key={type}
                  className={`border rounded-lg px-4 py-3 min-h-[44px] text-sm cursor-pointer flex items-center gap-2 ${
                    serviceType === type ? "border-brand-orange bg-orange-50" : "border-gray-200"
                  }`}
                >
                  <input
                    type="radio"
                    name="serviceType"
                    value={type}
                    checked={serviceType === type}
                    onChange={(e) => setServiceType(e.target.value)}
                  />
                  {type}
                </label>
              ))}
            </div>

            {serviceType === "Doorstep Pickup" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  required
                  value={address.fullName}
                  onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                  placeholder="Full Name"
                  className="border rounded-lg px-3 py-3 min-h-[44px] text-sm col-span-1 sm:col-span-2"
                />
                <input
                  required
                  value={address.phone}
                  onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                  placeholder="Phone Number"
                  className="border rounded-lg px-3 py-3 min-h-[44px] text-sm col-span-1 sm:col-span-2"
                />
                <input
                  required
                  value={address.line1}
                  onChange={(e) => setAddress({ ...address, line1: e.target.value })}
                  placeholder="Address Line 1"
                  className="border rounded-lg px-3 py-3 min-h-[44px] text-sm col-span-1 sm:col-span-2"
                />
                <input
                  value={address.line2}
                  onChange={(e) => setAddress({ ...address, line2: e.target.value })}
                  placeholder="Address Line 2 (optional)"
                  className="border rounded-lg px-3 py-3 min-h-[44px] text-sm col-span-1 sm:col-span-2"
                />
                <input
                  required
                  value={address.city}
                  onChange={(e) => setAddress({ ...address, city: e.target.value })}
                  placeholder="City"
                  className="border rounded-lg px-3 py-3 min-h-[44px] text-sm"
                />
                <input
                  required
                  value={address.state}
                  onChange={(e) => setAddress({ ...address, state: e.target.value })}
                  placeholder="State"
                  className="border rounded-lg px-3 py-3 min-h-[44px] text-sm"
                />
                <input
                  required
                  value={address.pincode}
                  onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
                  placeholder="Pincode"
                  className="border rounded-lg px-3 py-3 min-h-[44px] text-sm col-span-1 sm:col-span-2"
                />
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                required
                type="date"
                value={bookingDate}
                onChange={(e) => setBookingDate(e.target.value)}
                className="border rounded-lg px-3 py-3 min-h-[44px] text-sm"
              />
              <select
                required
                value={bookingSlot}
                onChange={(e) => setBookingSlot(e.target.value)}
                className="border rounded-lg px-3 py-3 min-h-[44px] text-sm"
              >
                <option value="">Select time slot</option>
                {catalog.timeSlots.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <button type="submit" disabled={loading} className="btn-primary w-full py-3 min-h-[44px] mt-2">
              {loading ? "Booking..." : "Confirm Booking"}
            </button>
            <p className="text-xs text-gray-400 text-center">
              You need to be logged in to book.{" "}
              <Link to="/login" className="text-brand-orange font-semibold">
                Login
              </Link>
            </p>
          </form>
        )}

        {error && step !== 3 && <p className="text-red-500 text-sm mt-4">{error}</p>}

        {step !== 3 && (
          <div className="flex justify-between gap-3 mt-6">
            <button
              type="button"
              onClick={goBack}
              disabled={step === 0}
              className="px-5 py-3 min-h-[44px] rounded-lg border text-sm font-medium text-gray-600 disabled:opacity-40"
            >
              Back
            </button>
            <button
              type="button"
              onClick={goNext}
              disabled={loading}
              className="btn-primary px-6 py-3 min-h-[44px] text-sm"
            >
              {step === 2 ? "Continue to Booking" : "Continue"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default RepairMobile;
