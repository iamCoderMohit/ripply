import "next-auth";

declare module "next-auth" {
  interface Session {
    accessToken?: string;
    tier?: "FREE" | "PRO" | "ULTRA";
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
    };
  }
}