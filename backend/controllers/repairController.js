import RepairRequest from "../models/RepairRequest.js";
import {
  mobileBrands,
  mobileModelsByBrand,
  repairIssues,
  timeSlots,
} from "../utils/mobileCatalog.js";

// @desc   Get brands/models/issues catalog for the Repair Mobile flow
// @route  GET /api/repair/catalog
export const getRepairCatalog = (req, res) => {
  res.json({ brands: mobileBrands, modelsByBrand: mobileModelsByBrand, issues: repairIssues, timeSlots });
};

const computeEstimate = (issueIds) => {
  const selected = repairIssues.filter((issue) => issueIds.includes(issue.id));
  const estimatedCost = selected.reduce((sum, issue) => sum + issue.baseCost, 0);
  return { selected, estimatedCost };
};

// @desc   Get a repair cost estimate for the selected issues
// @route  POST /api/repair/estimate
export const getRepairEstimate = (req, res, next) => {
  try {
    const { issueIds } = req.body;
    if (!issueIds || !Array.isArray(issueIds) || issueIds.length === 0) {
      return res.status(400).json({ message: "issueIds (array) is required" });
    }
    const { selected, estimatedCost } = computeEstimate(issueIds);
    res.json({ issues: selected, estimatedCost });
  } catch (error) {
    next(error);
  }
};

// @desc   Create a repair request (brand, model, issues, booking)
// @route  POST /api/repair
export const createRepairRequest = async (req, res, next) => {
  try {
    const { brand, model, issueIds, serviceType, address, bookingDate, bookingSlot } = req.body;

    if (!brand || !model || !issueIds?.length || !serviceType) {
      return res
        .status(400)
        .json({ message: "brand, model, issueIds and serviceType are required" });
    }

    const { selected, estimatedCost } = computeEstimate(issueIds);

    const repairRequest = await RepairRequest.create({
      user: req.user._id,
      brand,
      model,
      issues: selected,
      estimatedCost,
      serviceType,
      address,
      bookingDate,
      bookingSlot,
      status: "Booked",
    });

    res.status(201).json(repairRequest);
  } catch (error) {
    next(error);
  }
};

// @desc   Get logged-in user's repair requests
// @route  GET /api/repair/myrequests
export const getMyRepairRequests = async (req, res, next) => {
  try {
    const requests = await RepairRequest.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    next(error);
  }
};

// @desc   Get a repair request by id (Repair Tracking)
// @route  GET /api/repair/:id
export const getRepairRequestById = async (req, res, next) => {
  try {
    const request = await RepairRequest.findById(req.params.id);
    if (!request) return res.status(404).json({ message: "Repair request not found" });

    if (request.user.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not authorized to view this request" });
    }

    res.json(request);
  } catch (error) {
    next(error);
  }
};

// @desc   Get all repair requests (admin)
// @route  GET /api/repair
export const getAllRepairRequests = async (req, res, next) => {
  try {
    const requests = await RepairRequest.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    next(error);
  }
};

// @desc   Update repair request status (admin)
// @route  PUT /api/repair/:id/status
export const updateRepairRequestStatus = async (req, res, next) => {
  try {
    const request = await RepairRequest.findById(req.params.id);
    if (!request) return res.status(404).json({ message: "Repair request not found" });

    request.status = req.body.status || request.status;
    if (req.body.finalCost) request.finalCost = req.body.finalCost;

    const updated = await request.save();
    res.json(updated);
  } catch (error) {
    next(error);
  }
};
