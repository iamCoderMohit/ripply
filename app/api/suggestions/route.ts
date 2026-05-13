import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";
import { authOptions } from "@/lib/auth";
import { getUserKey } from "@/lib/keys";

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { niche, count = 5 } = await req.json();

  // use user's own Groq key if saved, else fall back to default
  const byokKey = await getUserKey(session.user.id, "GROQ");
  const apiKey = byokKey ?? process.env.GROQ_API_KEY!;

  const groq = new Groq({ apiKey });

  const prompt = `You are a viral X (Twitter) content strategist specializing in ${niche}.

Generate ${count} high-performing post ideas for the ${niche} niche.

Return ONLY a JSON array, no markdown, no explanation. Each item must have:
- "id": unique string
- "content": the full post text (max 280 chars, no hashtags unless natural)
- "hook": one-line reason why this will perform well
- "type": one of "opinion", "thread-starter", "tip", "hot-take", "story"
- "estimatedLikes": realistic number between 50-2000

Example format:
[{"id":"1","content":"...","hook":"...","type":"opinion","estimatedLikes":340}]`;

  try {
    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.85,
      max_tokens: 1500,
    });

    const text = completion.choices[0]?.message?.content ?? "[]";
    const clean = text.replace(/```json|```/g, "").trim();
    const posts = JSON.parse(clean);

    return NextResponse.json({ posts, usingByok: !!byokKey });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Failed to generate suggestions" },
      { status: 500 }
    );
  }
}