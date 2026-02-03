export interface SocialProfile {
  email: string;
  name: string;
  externalId: string;
}

export interface AuthStrategy {
  verify: (token: string) => Promise<SocialProfile>;
}