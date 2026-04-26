"use server";

import { db } from "@/db";
import { transcripts } from "@/db/schema";
import { auth } from "@/lib/auth";
import { desc, eq } from "drizzle-orm";
import { headers } from "next/headers";

export async function getTranscripts() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  return await db
    .select()
    .from(transcripts)
    .where(eq(transcripts.userId, session.user.id))
    .orderBy(desc(transcripts.createdAt));
}
