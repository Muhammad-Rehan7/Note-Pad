import express from "express";

import {
  signupController,
  loginController,
  logoutController,
  checkAuthController,
} from "../controllers/auth.controller.js";
import { protectRoute } from "../middleware/protectRoute.js";

const router = express.Router();

router.post("/signup", signupController);
router.post("/login", loginController);
router.post("/logout", logoutController);
router.get("/check", protectRoute, checkAuthController);

export default router;
