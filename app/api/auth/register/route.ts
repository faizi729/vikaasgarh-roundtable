import { NextResponse } from "next/server";
import { compare, hash } from "bcryptjs";
import { randomUUID } from "crypto";
import {
  createSessionToken,
  getSessionCookieOptions,
  SESSION_COOKIE,
  toPublicUser,
} from "@/lib/auth";
import { createUser, getUserByEmail } from "@/lib/users-store";

export async function POST(request: Request) {
  const body = (await request.json()) as {
    name?: string;
    email?: string;
    password?: string;
  };

  const name = body.name?.trim();
  const email = body.email?.trim().toLowerCase();
  const password = body.password ?? "";

  if (!name || !email || password.length < 6) {
    return NextResponse.json(
      { error: "Name, email, and password (min 6 characters) are required." },
      { status: 400 },
    );
  }

  const existing = await getUserByEmail(email);
  if (existing) {
    return NextResponse.json({ error: "An account with this email already exists." }, { status: 400 });
  }

  const user = await createUser({
    id: randomUUID(),
    name,
    email,
    passwordHash: await hash(password, 10),
    createdAt: new Date().toISOString(),
  });

  const token = createSessionToken(user.id);
  const response = NextResponse.json({ user: toPublicUser(user) }, { status: 201 });
  response.cookies.set(SESSION_COOKIE, token, getSessionCookieOptions());
  return response;
}
