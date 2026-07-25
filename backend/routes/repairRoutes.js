import express from "express";
import {
  getRepairCatalog,
  getRepairEstimate,
  createRepairRequest,
  getMyRepairRequests,
  getRepairRequestById,
  getAllRepairRequests,
  updateRepairRequestStatus,
} from "../controllers/repairController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/catalog", getRepairCatalog);
router.post("/estimate", getRepairEstimate);
router.post("/", protect, createRepairRequest);
router.get("/myrequests", protect, getMyRepairRequests);
router.get("/", protect, admin, getAllRepairRequests);
router.get("/:id", protect, getRepairRequestById);
router.put("/:id/status", protect, admin, updateRepairRequestStatus);

export default router;
