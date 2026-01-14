import express from "express";

import { getProfile } from "../controllers/userProfile.controller.js";
import { protectRoute } from "../middleware/protectRoute.js";

const router = express.Router();

router.get("/profile/:id", protectRoute, getProfile);

export default router;
