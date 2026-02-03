import { Request, Response } from "express";
import { ApiResponse } from "../../utils/ApiResponse";
import {
  registerUser,
  loginUser,
  forgotPassword,
  resetPassword,
  refreshToken,
  handleSocialAuth
} from "./auth.service";
import { signAccessToken, signRefreshToken, verifyRefreshToken } from "../../utils/token";
import { refreshTokenCookieOptions } from "../../utils/cookie";
import { AuthRequest } from "./auth.middleware";
import { ApiError } from "../../utils/ApiError";

export async function login(req: Request, res: Response) {
  const { email, password, provider, token } = req.body;
  let user;

  if (provider && token) {
    user = await handleSocialAuth(provider, token);
  } else {
    user = await loginUser(email, password);
  }

  const accessToken = signAccessToken({ id: user.id });
  const refreshToken = signRefreshToken({ id: user.id });

  res
    .cookie("refreshToken", refreshToken, refreshTokenCookieOptions)
    .json(new ApiResponse({ user, accessToken }, "Login successful"));
}

export async function register(req: Request, res: Response) {
  const { name, email, password, provider, token } = req.body;
  let user;

  if (provider && token) {
    user = await handleSocialAuth(provider, token);
  } else {
    user = await registerUser(email, password, name);
  }

  const accessToken = signAccessToken({ id: user.id });
  const refreshToken = signRefreshToken({ id: user.id });

  res
    .cookie("refreshToken", refreshToken, refreshTokenCookieOptions)
    .status(201)
    .json(new ApiResponse({ user, accessToken }, "User registered"));
}

export async function forgotPasswordHandler(req: Request, res: Response) {
  const { email } = req.body;

  const token = await forgotPassword(email);

  res.json(new ApiResponse(null, "If email exists, reset link sent"));
}

export async function resetPasswordHandler(req: Request, res: Response) {
  const { token } = req.params;
  const { password } = req.body;

  await resetPassword(token as string, password);

  res.json(new ApiResponse(null, "Password reset successful"));
}

export async function refresh(req: AuthRequest, res: Response) {
  const token = req.cookies.refreshToken;
  const data = await refreshToken(token);
  res.json({ accessToken: data.accessToken, user: data.user });
}


export async function logout(req: AuthRequest, res: Response) {
  res
    .clearCookie("refreshToken", refreshTokenCookieOptions)
    .json(new ApiResponse(null, "Logged out successfully"));
}

