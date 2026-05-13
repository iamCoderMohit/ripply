import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { OAuth } from "oauth";
import { authOptions } from "@/lib/auth";
import { getUserKeys } from "@/lib/keys";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const { content } = await req.json();

  if (!content || typeof content !== "string") {
    return NextResponse.json({ error: "No content provided" }, { status: 400 });
  }

  if (content.length > 280) {
    return NextResponse.json(
      { error: "Post exceeds 280 characters" },
      { status: 400 }
    );
  }

  // fetch user's X credentials from DB
  const keys = await getUserKeys(session.user.id, [
    "X_CONSUMER_KEY",
    "X_CONSUMER_SECRET",
    "X_ACCESS_TOKEN",
    "X_ACCESS_SECRET",
  ]);

  const consumerKey = keys["X_CONSUMER_KEY"];
  const consumerSecret = keys["X_CONSUMER_SECRET"];
  const accessToken = keys["X_ACCESS_TOKEN"];
  const accessSecret = keys["X_ACCESS_SECRET"];

  if (!consumerKey || !consumerSecret || !accessToken || !accessSecret) {
    return NextResponse.json(
      {
        error:
          "X credentials not set up. Go to Settings → Pro Features to add your X Developer credentials.",
      },
      { status: 403 }
    );
  }

  try {
    const oauth = new OAuth(
      "https://api.twitter.com/oauth/request_token",
      "https://api.twitter.com/oauth/access_token",
      consumerKey,
      consumerSecret,
      "1.0A",
      null,
      "HMAC-SHA1"
    );

    const url = "https://api.twitter.com/2/tweets";
    const body = JSON.stringify({ text: content });

    const authHeader = oauth.authHeader(url, accessToken, accessSecret, "POST");

    const res = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: authHeader,
        "Content-Type": "application/json",
      },
      body,
    });

    const data = await res.json();

    if (!res.ok) {
      console.error("Twitter API error:", data);
      return NextResponse.json(
        { error: data?.detail ?? data?.errors?.[0]?.message ?? "Failed to post" },
        { status: res.status }
      );
    }

    return NextResponse.json({ success: true, tweetId: data.data?.id });
  } catch (err) {
    console.error("Post error:", err);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}