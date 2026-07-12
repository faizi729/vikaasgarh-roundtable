import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { getCurrentUser } from "@/lib/auth";
import { createApplication } from "@/lib/applications-store";

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "You must be logged in to submit an application." }, { status: 401 });
  }

  const body = (await request.json()) as {
    fullName?: string;
    email?: string;
    phone?: string;
    category?: string;
    projectTitle?: string;
    description?: string;
  };

  const fullName = body.fullName?.trim();
  const email = body.email?.trim().toLowerCase();
  const phone = body.phone?.trim();
  const category = body.category?.trim();
  const projectTitle = body.projectTitle?.trim();
  const description = body.description?.trim();

  if (!fullName || !email || !phone || !category || !projectTitle || !description) {
    return NextResponse.json({ error: "All application fields are required." }, { status: 400 });
  }

  const application = await createApplication({
    id: randomUUID(),
    userId: user.id,
    fullName,
    email,
    phone,
    category,
    projectTitle,
    description,
    createdAt: new Date().toISOString(),
  });

  return NextResponse.json(application, { status: 201 });
}
