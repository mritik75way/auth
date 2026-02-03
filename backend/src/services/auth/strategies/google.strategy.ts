import { OAuth2Client } from "google-auth-library";
import { AuthStrategy, SocialProfile } from "./types";
import { env } from "../../../config/env";

const client = new OAuth2Client(env.GOOGLE_CLIENT_ID);

export const GoogleStrategy: AuthStrategy = {
  async verify(token: string): Promise<SocialProfile> {
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: env.GOOGLE_CLIENT_ID,
    });
    const payload = ticket.getPayload();
    if (!payload) throw new Error("Invalid Google Token");

    return {
      email: payload.email!,
      name: payload.name!,
      externalId: payload.sub!,
    };
  }
};