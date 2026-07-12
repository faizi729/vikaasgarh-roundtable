import { NextResponse } from "next/server";
import { compare } from "bcryptjs";
import {
  createSessionToken,
  getSessionCookieOptions,
  SESSION_COOKIE,
  toPublicUser,
} from "@/lib/auth";
import { getUserByEmail } from "@/lib/users-store";

export async function POST(request: Request) {
  const body = (await request.json()) as {
    email?: string;
    password?: string;
  };

  const email = body.email?.trim().toLowerCase();
  const password = body.password ?? "";

  if (!email || !password) {
    return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
  }

  const user = await getUserByEmail(email);
  if (!user || !(await compare(password, user.passwordHash))) {
    return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
  }

  const token = createSessionToken(user.id);
  const response = NextResponse.json({ user: toPublicUser(user) });
  response.cookies.set(SESSION_COOKIE, token, getSessionCookieOptions());
  return response;
}
