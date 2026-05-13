import { db } from "@/lib/db";
import { decrypt } from "@/lib/encrypt";
import type { Provider } from "@prisma/client";

// fetch one decrypted key for a user
export async function getUserKey(
  userId: string,
  provider: Provider
): Promise<string | null> {
  const row = await db.apiKey.findUnique({
    where: { userId_provider: { userId, provider } },
  });
  if (!row) return null;
  try {
    return decrypt(row.encrypted);
  } catch {
    return null;
  }
}

// fetch multiple keys at once
export async function getUserKeys(
  userId: string,
  providers: Provider[]
): Promise<Partial<Record<Provider, string>>> {
  const rows = await db.apiKey.findMany({
    where: { userId, provider: { in: providers } },
  });

  const result: Partial<Record<Provider, string>> = {};
  for (const row of rows) {
    try {
      result[row.provider] = decrypt(row.encrypted);
    } catch {
      // skip corrupted keys
    }
  }
  return result;
}