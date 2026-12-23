import { NextResponse } from "next/server";
import { hashPassword, requireAdmin } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { listUsers } from "@/lib/repository";
import { createUserSchema } from "@/lib/validators";

export async function GET() {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Admin privileges required" }, { status: 403 });
  return NextResponse.json({ users: listUsers() });
}

export async function POST(req: Request) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Admin privileges required" }, { status: 403 });

  const parsed = createUserSchema.safeParse(await req.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid user" }, { status: 400 });
  }

  const db = getDb();
  const exists = db
    .prepare("SELECT id FROM users WHERE LOWER(email) = LOWER(?)")
    .get(parsed.data.email);
  if (exists) {
    return NextResponse.json({ error: "A user with this email already exists" }, { status: 409 });
  }

  db.prepare("INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)").run(
    parsed.data.name,
    parsed.data.email.toLowerCase(),
    hashPassword(parsed.data.password),
    parsed.data.role
  );

  return NextResponse.json({ users: listUsers() }, { status: 201 });
}
