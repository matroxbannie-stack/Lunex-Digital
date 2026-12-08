import express from "express";
import {
  getApprovedReviews,
  getAllReviews,
  createReview,
  toggleApproveReview,
  deleteReview,
} from "../controllers/reviewController.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();

router.route("/").get(getApprovedReviews).post(createReview);
router.get("/all", protect, adminOnly, getAllReviews);
router.put("/:id/approve", protect, adminOnly, toggleApproveReview);
router.delete("/:id", protect, adminOnly, deleteReview);

export default router;
