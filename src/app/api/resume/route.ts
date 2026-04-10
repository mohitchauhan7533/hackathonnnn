import { promises as fs } from "fs";
import path from "path";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const DEMO_EMAIL = "demo@mentorora.app";

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") || "";
  if (!contentType.includes("multipart/form-data")) {
    return NextResponse.json({ error: "Content type must be multipart/form-data" }, { status: 400 });
  }

  const formData = await request.formData();
  const file = formData.get("resume");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No resume file provided" }, { status: 400 });
  }

  if (file.type !== "application/pdf") {
    return NextResponse.json({ error: "Only PDF files are accepted" }, { status: 400 });
  }

  const uploadDir = path.join(process.cwd(), "uploads");
  await fs.mkdir(uploadDir, { recursive: true });

  const fileName = `${Date.now()}-${file.name}`;
  const filePath = path.join(uploadDir, fileName);
  const buffer = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(filePath, buffer);

  const user = await prisma.user.update({
    where: { email: DEMO_EMAIL },
    data: {
      resumeFileName: fileName,
      resumeUploadedAt: new Date(),
    },
  });

  return NextResponse.json({
    message: "Resume uploaded successfully",
    fileName: file.name,
    uploadPath: filePath,
    uploadedAt: user.resumeUploadedAt?.toISOString(),
  });
}

export async function GET() {
  const user = await prisma.user.findUnique({
    where: { email: DEMO_EMAIL },
    select: {
      resumeFileName: true,
      resumeUploadedAt: true,
    },
  });

  if (!user) {
    return NextResponse.json({ error: "Demo user not found" }, { status: 404 });
  }

  return NextResponse.json({
    resumeFileName: user.resumeFileName,
    resumeUploadedAt: user.resumeUploadedAt?.toISOString() ?? null,
  });
}
