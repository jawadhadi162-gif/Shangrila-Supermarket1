// import express from "express";
// import { forgetPassword, login, logout, signup, verifyEmail} from "../controllers/auth.controller.js";
// import { protectRoute } from "../middleware/auth.middleware.js";

// const router = express.Router();

// router.post("/signup", signup);
// router.post("/login", login);
// router.post("/logout", logout);
// router.post("/verify-email",protectRoute, verifyEmail);
// router.post("/forget_password", forgetPassword);

// export default router;

import express from "express";
import {
  forgetPassword,
  login,
  logout,
  signup,
  verifyEmail,
} from "../controllers/auth.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout);

// ❌ Don't use protectRoute here
router.post("/verify-email", verifyEmail);

router.post("/forget_password", forgetPassword);

export default router;
