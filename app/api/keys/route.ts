import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { encrypt, decrypt } from "@/lib/encrypt";
import { authOptions } from "@/lib/auth";

// GET — fetch all keys for the user (masked)
export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const keys = await db.apiKey.findMany({
    where: { userId: session.user.id },
    select: { provider: true, updatedAt: true },
  });

  // just return which providers are saved, not the actual keys
  return NextResponse.json({ keys });
}

// POST — save or update a key
export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const { provider, value } = await req.json();

  if (!provider || !value) {
    return NextResponse.json({ error: "Missing provider or value" }, { status: 400 });
  }

  const encrypted = encrypt(value);

  await db.apiKey.upsert({
    where: { userId_provider: { userId: session.user.id, provider } },
    update: { encrypted },
    create: { userId: session.user.id, provider, encrypted },
  });

  return NextResponse.json({ success: true });
}

// DELETE — remove a key
export async function DELETE(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const { provider } = await req.json();

  await db.apiKey.deleteMany({
    where: { userId: session.user.id, provider },
  });

  return NextResponse.json({ success: true });
}