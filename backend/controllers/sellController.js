import SellRequest from "../models/SellRequest.js";
import {
  mobileBrands,
  mobileModelsByBrand,
  baseResaleValueByModel,
  conditionMultipliers,
  timeSlots,
} from "../utils/mobileCatalog.js";

// @desc   Get brands/models catalog for the Sell Mobile flow
// @route  GET /api/sell/catalog
export const getSellCatalog = (req, res) => {
  res.json({ brands: mobileBrands, modelsByBrand: mobileModelsByBrand, timeSlots });
};

const computeQuote = (model, conditionAssessment) => {
  const baseValue = baseResaleValueByModel[model] || 8000;
  const { screen, body, batteryHealth, functional } = conditionAssessment;

  const multiplier =
    (conditionMultipliers.screen[screen] ?? 1) *
    (conditionMultipliers.body[body] ?? 1) *
    (conditionMultipliers.batteryHealth[batteryHealth] ?? 1) *
    (conditionMultipliers.functional[functional] ?? 1);

  const estimatedQuote = Math.round((baseValue * multiplier) / 50) * 50;
  return { baseValue, estimatedQuote };
};

// @desc   Get an instant quote based on device + condition assessment
// @route  POST /api/sell/quote
export const getInstantQuote = (req, res, next) => {
  try {
    const { model, conditionAssessment } = req.body;
    if (!model || !conditionAssessment) {
      return res.status(400).json({ message: "model and conditionAssessment are required" });
    }
    const { baseValue, estimatedQuote } = computeQuote(model, conditionAssessment);
    res.json({ baseValue, estimatedQuote });
  } catch (error) {
    next(error);
  }
};

// @desc   Create a sell request (device details, IMEI, condition, photos, pickup)
// @route  POST /api/sell
export const createSellRequest = async (req, res, next) => {
  try {
    const {
      brand,
      model,
      storage,
      color,
      imei,
      conditionAssessment,
      photos,
      pickupAddress,
      pickupDate,
      pickupSlot,
    } = req.body;

    if (!brand || !model || !imei || !conditionAssessment) {
      return res
        .status(400)
        .json({ message: "brand, model, imei and conditionAssessment are required" });
    }

    const { baseValue, estimatedQuote } = computeQuote(model, conditionAssessment);

    const sellRequest = await SellRequest.create({
      user: req.user._id,
      brand,
      model,
      storage,
      color,
      imei,
      conditionAssessment,
      photos: photos || [],
      baseValue,
      estimatedQuote,
      pickupAddress,
      pickupDate,
      pickupSlot,
      status: pickupDate ? "Pickup Scheduled" : "Quote Generated",
    });

    res.status(201).json(sellRequest);
  } catch (error) {
    next(error);
  }
};

// @desc   Get logged-in user's sell requests
// @route  GET /api/sell/myrequests
export const getMySellRequests = async (req, res, next) => {
  try {
    const requests = await SellRequest.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    next(error);
  }
};

// @desc   Get a sell request by id (Sell Request Tracking)
// @route  GET /api/sell/:id
export const getSellRequestById = async (req, res, next) => {
  try {
    const request = await SellRequest.findById(req.params.id);
    if (!request) return res.status(404).json({ message: "Sell request not found" });

    if (request.user.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized to view this request" });
    }

    res.json(request);
  } catch (error) {
    next(error);
  }
};

// @desc   Get all sell requests (admin)
// @route  GET /api/sell
export const getAllSellRequests = async (req, res, next) => {
  try {
    const requests = await SellRequest.find().populate("user", "name email").sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    next(error);
  }
};

// @desc   Update sell request status (admin)
// @route  PUT /api/sell/:id/status
export const updateSellRequestStatus = async (req, res, next) => {
  try {
    const request = await SellRequest.findById(req.params.id);
    if (!request) return res.status(404).json({ message: "Sell request not found" });

    request.status = req.body.status || request.status;
    if (req.body.finalQuote) request.finalQuote = req.body.finalQuote;

    const updated = await request.save();
    res.json(updated);
  } catch (error) {
    next(error);
  }
};
