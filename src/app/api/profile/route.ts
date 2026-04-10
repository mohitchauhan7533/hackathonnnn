import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const DEMO_EMAIL = "demo@mentorora.app";

export async function GET() {
  const user = await prisma.user.findUnique({
    where: { email: DEMO_EMAIL },
    select: {
      name: true,
      email: true,
      college: true,
      department: true,
      year: true,
      skills: true,
      dreamCompanies: true,
      readinessScore: true,
      tasksCompleted: true,
      streak: true,
      resumeFileName: true,
      resumeUploadedAt: true,
    },
  });

  if (!user) {
    return NextResponse.json({ error: "Demo user not found" }, { status: 404 });
  }

  return NextResponse.json({
    ...user,
    skills: user.skills ? user.skills.split(",").map((item) => item.trim()).filter(Boolean) : [],
    dreamCompanies: user.dreamCompanies
      ? user.dreamCompanies.split(",").map((item) => item.trim()).filter(Boolean)
      : [],
    resumeUploadedAt: user.resumeUploadedAt?.toISOString() ?? null,
  });
}

export async function PATCH(request: Request) {
  const body = await request.json();
  const { name, college, department, year, dreamCompanies, skills } = body;

  const data: Record<string, unknown> = {};
  if (name !== undefined) data.name = name;
  if (college !== undefined) data.college = college;
  if (department !== undefined) data.department = department;
  if (year !== undefined) data.year = year;
  if (dreamCompanies !== undefined) {
    data.dreamCompanies = Array.isArray(dreamCompanies)
      ? dreamCompanies.join(", ")
      : dreamCompanies;
  }
  if (skills !== undefined) {
    data.skills = Array.isArray(skills) ? skills.join(", ") : skills;
  }

  if (Object.keys(data).length === 0) {
    return NextResponse.json({ error: "No profile fields provided" }, { status: 400 });
  }

  try {
    const user = await prisma.user.update({
      where: { email: DEMO_EMAIL },
      data,
      select: {
        name: true,
        email: true,
        college: true,
        department: true,
        year: true,
        skills: true,
        dreamCompanies: true,
        readinessScore: true,
        tasksCompleted: true,
        streak: true,
        resumeFileName: true,
        resumeUploadedAt: true,
      },
    });

    return NextResponse.json({
      ...user,
      skills: user.skills ? user.skills.split(",").map((item) => item.trim()).filter(Boolean) : [],
      dreamCompanies: user.dreamCompanies
        ? user.dreamCompanies.split(",").map((item) => item.trim()).filter(Boolean)
        : [],
      resumeUploadedAt: user.resumeUploadedAt?.toISOString() ?? null,
    });
  } catch (error) {
    return NextResponse.json({ error: "Unable to update profile" }, { status: 500 });
  }
}
