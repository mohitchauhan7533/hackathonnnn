import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const DEMO_EMAIL = "demo@mentorora.app";

export async function GET() {
  const user = await prisma.user.findUnique({
    where: { email: DEMO_EMAIL },
    include: { tasks: true },
  });

  if (!user) {
    return NextResponse.json({ error: "Demo user not found" }, { status: 404 });
  }

  return NextResponse.json({ tasks: user.tasks });
}

export async function POST(request: Request) {
  const body = await request.json();
  const { title, description } = body;

  if (!title) {
    return NextResponse.json({ error: "title is required" }, { status: 400 });
  }

  const user = await prisma.user.findUnique({
    where: { email: DEMO_EMAIL },
  });

  if (!user) {
    return NextResponse.json({ error: "Demo user not found" }, { status: 404 });
  }

  const task = await prisma.task.create({
    data: {
      title,
      description,
      userId: user.id,
    },
  });

  return NextResponse.json(task, { status: 201 });
}

export async function PATCH(request: Request) {
  const body = await request.json();
  const { id, completed } = body;

  if (!id || typeof completed !== "boolean") {
    return NextResponse.json(
      { error: "id and completed boolean are required" },
      { status: 400 },
    );
  }

  try {
    const task = await prisma.task.update({
      where: { id },
      data: { completed },
    });

    return NextResponse.json(task);
  } catch (error) {
    return NextResponse.json({ error: "Task not found" }, { status: 404 });
  }
}
