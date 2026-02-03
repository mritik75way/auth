import { GoogleStrategy } from "./google.strategy";
import { AuthStrategy } from "./types";

const strategies: Record<string, AuthStrategy> = {
  google: GoogleStrategy,
};

export const getStrategy = (provider: string): AuthStrategy => {
  const strategy = strategies[provider];
  if (!strategy) throw new Error("Provider not supported");
  return strategy;
};