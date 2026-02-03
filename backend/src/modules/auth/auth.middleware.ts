import { Request, Response, NextFunction } from "express";
import { verifyAccessToken } from "../../utils/token";
import { ApiError } from "../../utils/ApiError";

export interface AuthRequest extends Request {
  userId?: string;
}

export function protect(req: AuthRequest, res: Response, next: NextFunction) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }

  try {
    const payload = verifyAccessToken(token) as { id: string };
    req.userId = payload.id;
    next();
  } catch {
    throw new ApiError(401, "Unauthorized");
  }
}
