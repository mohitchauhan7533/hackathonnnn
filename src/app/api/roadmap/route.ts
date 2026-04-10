import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const DEMO_EMAIL = "demo@mentorora.app";

export async function GET() {
  const user = await prisma.user.findUnique({
    where: { email: DEMO_EMAIL },
    include: { roadmapItems: true },
  });

  if (!user) {
    return NextResponse.json({ error: "Demo user not found" }, { status: 404 });
  }

  return NextResponse.json({ roadmap: user.roadmapItems });
}
