import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Smartphone, Camera, X, CheckCircle2 } from "lucide-react";
import api from "../api/axios.js";

const steps = ["Device Details", "IMEI", "Condition", "Photos", "Quote", "Pickup"];

const conditionQuestions = [
  {
    key: "screen",
    label: "Screen Condition",
    options: [
      { value: "flawless", label: "Flawless, no scratches" },
      { value: "minorScratches", label: "Minor scratches" },
      { value: "cracked", label: "Cracked / damaged" },
    ],
  },
  {
    key: "body",
    label: "Body Condition",
    options: [
      { value: "flawless", label: "Flawless" },
      { value: "minorScratches", label: "Minor scratches / scuffs" },
      { value: "dented", label: "Dented / bent" },
    ],
  },
  {
    key: "batteryHealth",
    label: "Battery Health",
    options: [
      { value: "above90", label: "Above 90%" },
      { value: "between70And90", label: "70% - 90%" },
      { value: "below70", label: "Below 70%" },
    ],
  },
  {
    key: "functional",
    label: "Functional Issues",
    options: [
      { value: "allWorking", label: "Everything works fine" },
      { value: "minorIssues", label: "Minor issues (speaker, button, etc.)" },
      { value: "majorIssues", label: "Major issues (camera, network, etc.)" },
    ],
  },
];

const SellMobile = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [catalog, setCatalog] = useState({ brands: [], modelsByBrand: {}, timeSlots: [] });

  const [deviceDetails, setDeviceDetails] = useState({ brand: "", model: "", storage: "", color: "" });
  const [imei, setImei] = useState("");
  const [conditionAssessment, setConditionAssessment] = useState({
    screen: "",
    body: "",
    batteryHealth: "",
    functional: "",
  });
  const [photos, setPhotos] = useState([]); // [{name, previewUrl}]
  const [quote, setQuote] = useState(null);
  const [pickupAddress, setPickupAddress] = useState({
    fullName: "",
    phone: "",
    line1: "",
    line2: "",
    city: "",
    state: "",
    pincode: "",
  });
  const [pickupDate, setPickupDate] = useState("");
  const [pickupSlot, setPickupSlot] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchCatalog = async () => {
      try {
        const { data } = await api.get("/sell/catalog");
        setCatalog(data);
      } catch (err) {
        console.error("Failed to load catalog", err);
      }
    };
    fetchCatalog();
  }, []);

  const modelsForBrand = deviceDetails.brand ? catalog.modelsByBrand[deviceDetails.brand] || [] : [];

  const conditionComplete = Object.values(conditionAssessment).every(Boolean);

  const fetchQuote = async () => {
    setError("");
    setLoading(true);
    try {
      const { data } = await api.post("/sell/quote", {
        model: deviceDetails.model,
        conditionAssessment,
      });
      setQuote(data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to calculate quote");
    } finally {
      setLoading(false);
    }
  };

  const handlePhotoChange = (e) => {
    const files = Array.from(e.target.files || []).slice(0, 6);
    const mapped = files.map((file) => ({
      name: file.name,
      previewUrl: URL.createObjectURL(file),
    }));
    setPhotos((prev) => [...prev, ...mapped].slice(0, 6));
  };

  const removePhoto = (idx) => setPhotos((prev) => prev.filter((_, i) => i !== idx));

  const goNext = async () => {
    setError("");
    if (step === 0 && (!deviceDetails.brand || !deviceDetails.model)) {
      setError("Please select a brand and model.");
      return;
    }
    if (step === 1 && !/^\d{15}$/.test(imei)) {
      setError("IMEI must be exactly 15 digits. Dial *#06# on your phone to find it.");
      return;
    }
    if (step === 2 && !conditionComplete) {
      setError("Please answer all condition questions.");
      return;
    }
    if (step === 3) {
      await fetchQuote();
    }
    setStep((s) => Math.min(s + 1, steps.length - 1));
  };

  const goBack = () => {
    setError("");
    setStep((s) => Math.max(s - 1, 0));
  };

  const submitSellRequest = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await api.post("/sell", {
        brand: deviceDetails.brand,
        model: deviceDetails.model,
        storage: deviceDetails.storage,
        color: deviceDetails.color,
        imei,
        conditionAssessment,
        photos: photos.map((p) => p.name),
        pickupAddress,
        pickupDate,
        pickupSlot,
      });
      navigate(`/sell/requests/${data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to submit sell request. Please log in and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-6 py-6 md:py-8">
      <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-1">Sell Your Mobile</h1>
      <p className="text-sm text-gray-500 mb-6">Get an instant quote and free doorstep pickup.</p>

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
            <span className="text-[11px] sm:text-xs text-gray-500 ml-1.5 mr-2 whitespace-nowrap">
              {label}
            </span>
            {i < steps.length - 1 && <div className="w-4 sm:w-8 h-0.5 bg-gray-200 shrink-0" />}
          </div>
        ))}
      </div>

      <div className="card p-4 sm:p-6">
        {/* Step 0: Device Details */}
        {step === 0 && (
          <div className="space-y-4">
            <h2 className="font-semibold text-gray-800">Device Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="col-span-1 sm:col-span-2">
                <label className="block text-sm text-gray-600 mb-1">Brand</label>
                <select
                  value={deviceDetails.brand}
                  onChange={(e) =>
                    setDeviceDetails({ ...deviceDetails, brand: e.target.value, model: "" })
                  }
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
                  value={deviceDetails.model}
                  onChange={(e) => setDeviceDetails({ ...deviceDetails, model: e.target.value })}
                  disabled={!deviceDetails.brand}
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
              <input
                value={deviceDetails.storage}
                onChange={(e) => setDeviceDetails({ ...deviceDetails, storage: e.target.value })}
                placeholder="Storage (e.g. 128GB)"
                className="border rounded-lg px-3 py-3 min-h-[44px] text-sm w-full"
              />
              <input
                value={deviceDetails.color}
                onChange={(e) => setDeviceDetails({ ...deviceDetails, color: e.target.value })}
                placeholder="Color"
                className="border rounded-lg px-3 py-3 min-h-[44px] text-sm w-full"
              />
            </div>
          </div>
        )}

        {/* Step 1: IMEI */}
        {step === 1 && (
          <div className="space-y-4">
            <h2 className="font-semibold text-gray-800">IMEI Number</h2>
            <p className="text-xs text-gray-500">
              Dial <span className="font-semibold">*#06#</span> on your phone to find its 15-digit IMEI number.
            </p>
            <input
              value={imei}
              onChange={(e) => setImei(e.target.value.replace(/\D/g, "").slice(0, 15))}
              placeholder="Enter 15-digit IMEI"
              inputMode="numeric"
              className="w-full border rounded-lg px-3 py-3 min-h-[44px] text-sm tracking-widest"
            />
            <p className="text-xs text-gray-400">{imei.length}/15 digits</p>
          </div>
        )}

        {/* Step 2: Condition Assessment */}
        {step === 2 && (
          <div className="space-y-6">
            <h2 className="font-semibold text-gray-800">Condition Assessment</h2>
            {conditionQuestions.map((q) => (
              <div key={q.key}>
                <h3 className="text-sm font-medium text-gray-700 mb-2">{q.label}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {q.options.map((opt) => (
                    <label
                      key={opt.value}
                      className={`border rounded-lg px-3 py-3 min-h-[44px] flex items-center gap-2 text-sm cursor-pointer ${
                        conditionAssessment[q.key] === opt.value
                          ? "border-brand-orange bg-orange-50"
                          : "border-gray-200"
                      }`}
                    >
                      <input
                        type="radio"
                        name={q.key}
                        value={opt.value}
                        checked={conditionAssessment[q.key] === opt.value}
                        onChange={(e) =>
                          setConditionAssessment({ ...conditionAssessment, [q.key]: e.target.value })
                        }
                        className="shrink-0"
                      />
                      <span>{opt.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Step 3: Photo Upload */}
        {step === 3 && (
          <div className="space-y-4">
            <h2 className="font-semibold text-gray-800">Upload Photos</h2>
            <p className="text-xs text-gray-500">Add up to 6 clear photos of your device (front, back, sides).</p>
            <label className="flex flex-col items-center justify-center gap-2 border-2 border-dashed rounded-xl py-8 min-h-[44px] cursor-pointer text-gray-500 hover:border-brand-orange hover:text-brand-orange">
              <Camera size={28} />
              <span className="text-sm">Tap to add photos</span>
              <input type="file" accept="image/*" multiple onChange={handlePhotoChange} className="hidden" />
            </label>
            {photos.length > 0 && (
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
                {photos.map((p, i) => (
                  <div key={i} className="relative aspect-square rounded-lg overflow-hidden bg-gray-50 border">
                    <img src={p.previewUrl} alt={p.name} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removePhoto(i)}
                      className="absolute top-1 right-1 bg-black/50 text-white rounded-full w-6 h-6 flex items-center justify-center"
                    >
                      <X size={12} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Step 4: Instant Quote */}
        {step === 4 && (
          <div className="space-y-4 text-center py-4">
            <h2 className="font-semibold text-gray-800">Your Instant Quote</h2>
            {loading ? (
              <p className="text-sm text-gray-500">Calculating your quote...</p>
            ) : quote ? (
              <>
                <div className="flex flex-col items-center gap-1">
                  <Smartphone size={36} className="text-brand-orange" />
                  <p className="text-3xl font-bold text-gray-900">
                    ₹{quote.estimatedQuote.toLocaleString("en-IN")}
                  </p>
                  <p className="text-xs text-gray-400">
                    Base value ₹{quote.baseValue.toLocaleString("en-IN")}, adjusted for condition
                  </p>
                </div>
                <p className="text-xs text-gray-500 max-w-sm mx-auto">
                  Final payout may vary slightly after physical inspection at pickup.
                </p>
              </>
            ) : (
              <p className="text-sm text-gray-500">We couldn't calculate a quote. Please go back and try again.</p>
            )}
          </div>
        )}

        {/* Step 5: Pickup Scheduling */}
        {step === 5 && (
          <form onSubmit={submitSellRequest} className="space-y-4">
            <h2 className="font-semibold text-gray-800">Schedule Pickup</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                required
                value={pickupAddress.fullName}
                onChange={(e) => setPickupAddress({ ...pickupAddress, fullName: e.target.value })}
                placeholder="Full Name"
                className="border rounded-lg px-3 py-3 min-h-[44px] text-sm col-span-1 sm:col-span-2"
              />
              <input
                required
                value={pickupAddress.phone}
                onChange={(e) => setPickupAddress({ ...pickupAddress, phone: e.target.value })}
                placeholder="Phone Number"
                className="border rounded-lg px-3 py-3 min-h-[44px] text-sm col-span-1 sm:col-span-2"
              />
              <input
                required
                value={pickupAddress.line1}
                onChange={(e) => setPickupAddress({ ...pickupAddress, line1: e.target.value })}
                placeholder="Address Line 1"
                className="border rounded-lg px-3 py-3 min-h-[44px] text-sm col-span-1 sm:col-span-2"
              />
              <input
                value={pickupAddress.line2}
                onChange={(e) => setPickupAddress({ ...pickupAddress, line2: e.target.value })}
                placeholder="Address Line 2 (optional)"
                className="border rounded-lg px-3 py-3 min-h-[44px] text-sm col-span-1 sm:col-span-2"
              />
              <input
                required
                value={pickupAddress.city}
                onChange={(e) => setPickupAddress({ ...pickupAddress, city: e.target.value })}
                placeholder="City"
                className="border rounded-lg px-3 py-3 min-h-[44px] text-sm"
              />
              <input
                required
                value={pickupAddress.state}
                onChange={(e) => setPickupAddress({ ...pickupAddress, state: e.target.value })}
                placeholder="State"
                className="border rounded-lg px-3 py-3 min-h-[44px] text-sm"
              />
              <input
                required
                value={pickupAddress.pincode}
                onChange={(e) => setPickupAddress({ ...pickupAddress, pincode: e.target.value })}
                placeholder="Pincode"
                className="border rounded-lg px-3 py-3 min-h-[44px] text-sm col-span-1 sm:col-span-2"
              />
              <input
                required
                type="date"
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
                className="border rounded-lg px-3 py-3 min-h-[44px] text-sm"
              />
              <select
                required
                value={pickupSlot}
                onChange={(e) => setPickupSlot(e.target.value)}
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
              {loading ? "Submitting..." : "Confirm Pickup & Submit"}
            </button>
            <p className="text-xs text-gray-400 text-center">
              You need to be logged in to submit.{" "}
              <Link to="/login" className="text-brand-orange font-semibold">
                Login
              </Link>
            </p>
          </form>
        )}

        {error && step !== 5 && <p className="text-red-500 text-sm mt-4">{error}</p>}

        {step !== 5 && (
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
              {step === 4 ? "Continue to Pickup" : "Continue"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SellMobile;
