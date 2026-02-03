import { CookieOptions } from "express";
import { env } from "../config/env";

export const refreshTokenCookieOptions: CookieOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === "production",
  sameSite: env.NODE_ENV === "production" ? "strict" : "lax",
  path: "/",
  maxAge: 7 * 24 * 60 * 60 * 1000
};
