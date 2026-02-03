import { Router } from "express";
import { asyncHandler } from "../../middlewares/async.middleware";
import { validate } from "../../middlewares/validate.middleware";
import {
  loginSchema,
  registerSchema,
  forgotPasswordSchema,
  resetPasswordSchema
} from "./auth.schema";
import {
  login,
  register,
  refresh,
  logout,
  forgotPasswordHandler,
  resetPasswordHandler
} from "./auth.controller";

const router = Router();

router.post("/register", validate(registerSchema), asyncHandler(register));
router.post("/login", validate(loginSchema), asyncHandler(login));
router.post("/forgot-password", validate(forgotPasswordSchema), asyncHandler(forgotPasswordHandler));
router.post("/reset-password/:token", asyncHandler(resetPasswordHandler));
router.post("/refresh", asyncHandler(refresh)); // No auth middleware needed
router.post("/logout", asyncHandler(logout));

export default router;
