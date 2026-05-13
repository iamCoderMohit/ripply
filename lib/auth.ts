import TwitterProvider from "next-auth/providers/twitter";
import type { NextAuthOptions } from "next-auth";
import { db } from "@/lib/db";

export const authOptions: NextAuthOptions = {
  providers: [
    TwitterProvider({
      clientId: process.env.TWITTER_CLIENT_ID!,
      clientSecret: process.env.TWITTER_CLIENT_SECRET!,
      version: "2.0",
      authorization: {
        params: {
          scope: "users.read tweet.read tweet.write offline.access",
        },
      },
    }),
  ],
  callbacks: {
    async signIn({ user, account }) {
      if (!account || account.provider !== "twitter") return false;

      try {
        await db.user.upsert({
          where: { twitterId: account.providerAccountId },
          update: {
            name: user.name ?? undefined,
            image: user.image ?? undefined,
          },
          create: {
            twitterId: account.providerAccountId,
            name: user.name ?? undefined,
            image: user.image ?? undefined,
          },
        });
      } catch (err) {
        console.error("Failed to upsert user:", err);
        return false;
      }

      return true;
    },

    async jwt({ token, account }) {
      if (account) {
        token.accessToken = account.access_token;
        token.twitterId = account.providerAccountId;
      }
      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        const dbUser = await db.user.findUnique({
          where: { twitterId: token.twitterId as string },
          select: { id: true, tier: true },
        });
        session.user.id = dbUser?.id ?? token.sub!;
        session.tier = dbUser?.tier ?? "FREE";
      }
      session.accessToken = token.accessToken as string;
      return session;
    },

    async redirect({ baseUrl }) {
      return `${baseUrl}/dashboard`;
    },
  },
  pages: {
    signIn: "/login",
    error: "/login",
  },
  session: { strategy: "jwt" },
};