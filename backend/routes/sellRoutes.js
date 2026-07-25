import express from "express";
import {
  getSellCatalog,
  getInstantQuote,
  createSellRequest,
  getMySellRequests,
  getSellRequestById,
  getAllSellRequests,
  updateSellRequestStatus,
} from "../controllers/sellController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/catalog", getSellCatalog);
router.post("/quote", getInstantQuote);
router.post("/", protect, createSellRequest);
router.get("/myrequests", protect, getMySellRequests);
router.get("/", protect, admin, getAllSellRequests);
router.get("/:id", protect, getSellRequestById);
router.put("/:id/status", protect, admin, updateSellRequestStatus);

export default router;
