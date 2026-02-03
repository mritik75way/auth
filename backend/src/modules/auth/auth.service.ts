import bcrypt from "bcryptjs";
import crypto from "crypto";
import { User } from "./auth.model";
import { ApiError } from "../../utils/ApiError";
import { signAccessToken, verifyRefreshToken } from "../../utils/token";
import { env } from "../../config/env";
import { sendEmail } from "../../utils/email";
import { getStrategy } from "../../services/auth/strategies";

export async function handleSocialAuth(provider: string, token: string) {
  const strategy = getStrategy(provider);
  const profile = await strategy.verify(token);

  let user = await User.findOne({ email: profile.email });

  if (!user) {
    user = await User.create({
      name: profile.name,
      email: profile.email,
      password: crypto.randomBytes(16).toString("hex"),
    });
  }

  return {
    id: user._id,
    name: user.name,
    email: user.email,
  };
}

export async function registerUser(email: string, password: string, name: string) {
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    throw new ApiError(409, "Email already in use");
  }

  const user = await User.create({
    name,
    email,
    password,
  });

  return {
    id: user._id,
    name: user.name,
    email: user.email,
  };
}

export async function loginUser(email: string, password: string) {
  const user = await User.findOne({ email });

  if (!user) {
    throw new ApiError(401, "Invalid credentials");
  }

  const isValid = await bcrypt.compare(password, user.password);

  if (!isValid) {
    throw new ApiError(401, "Invalid credentials");
  }

  return {
    id: user._id,
    name: user.name,
    email: user.email,
  };
}

export async function forgotPassword(email: string) {
  const user = await User.findOne({ email });
  if (!user) return;

  const token = crypto.randomBytes(32).toString("hex");
  const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

  user.resetPasswordToken = hashedToken;
  user.resetPasswordExpires = new Date(Date.now() + 15 * 60 * 1000);
  await user.save();

  const resetUrl = `${env.CLIENT_ORIGIN}/reset-password/${token}`;
  const message = `You requested a password reset. Click the link to reset your password:\n\n${resetUrl}\n\nThis link expires in 15 minutes.`;

  try {
    await sendEmail(user.email, "Password Reset Request", message);
  } catch (err) {
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();
    throw new ApiError(500, "Email could not be sent");
  }

  return token;
}

export async function resetPassword(token: string, password: string) {
  const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

  const user = await User.findOne({
    resetPasswordToken: hashedToken,
    resetPasswordExpires: { $gt: new Date() },
  });

  if (!user) {
    throw new ApiError(400, "Invalid or expired token");
  }

  user.password = password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpires = undefined;

  await user.save();
}

export async function refreshToken(token?: string) {
  if (!token) throw new ApiError(401, "Unauthorized");

  try {
    const payload = verifyRefreshToken(token) as { id: string };
    const user = await User.findById(payload.id);

    if (!user) throw new ApiError(401, "Unauthorized");

    const accessToken = signAccessToken({ id: user._id });
    return { 
      accessToken, 
      user: { id: user._id, name: user.name, email: user.email } 
    };
  } catch {
    throw new ApiError(401, "Unauthorized");
  }
}
