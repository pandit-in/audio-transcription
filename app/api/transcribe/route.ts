import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { auth } from "@/lib/auth";
import { db } from "@/db";
import { transcripts } from "@/db/schema";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
const model = genAI.getGenerativeModel(
  { model: "gemini-2.5-flash" },
  { apiVersion: "v1" },
);

export async function POST(req: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: req.headers });
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (session.user.role !== "admin") {
      return NextResponse.json(
        { error: "Only admins can transcribe audio" },
        { status: 403 },
      );
    }

    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    // Convert file → buffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Convert to base64
    const base64Audio = buffer.toString("base64");

    const result = await model.generateContent([
      {
        inlineData: {
          mimeType: file.type, // e.g. audio/mp3
          data: base64Audio,
        },
      },
      {
        text: "Transcribe this audio clearly. Return only the text.",
      },
    ]);

    const response = await result.response;
    const transcript = response.text();

    // Save to DB
    await db.insert(transcripts).values({
      text: transcript,
      userId: session.user.id,
    });

    return NextResponse.json({ transcript });
  } catch (error) {
    console.error("[TRANSCRIBE_ERROR]:", error);
    const message =
      error instanceof Error ? error.message : "Something went wrong";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
