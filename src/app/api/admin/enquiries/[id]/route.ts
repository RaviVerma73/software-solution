import { NextResponse } from "next/server";
import { requireAdmin, requireAuth } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { enquiryUpdateSchema } from "@/lib/validators";

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await requireAuth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const parsed = enquiryUpdateSchema.safeParse(await req.json());
  if (!parsed.success) return NextResponse.json({ error: "Invalid data" }, { status: 400 });

  const db = getDb();
  const current = db.prepare("SELECT status, notes FROM enquiries WHERE id = ?").get(Number(id)) as
    | { status: string; notes: string }
    | undefined;
  if (!current) return NextResponse.json({ error: "Not found" }, { status: 404 });

  db.prepare("UPDATE enquiries SET status = ?, notes = ?, updated_at = datetime('now') WHERE id = ?").run(
    parsed.data.status ?? current.status,
    parsed.data.notes ?? current.notes,
    Number(id)
  );
  return NextResponse.json({ ok: true });
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await requireAdmin();
  if (!session) return NextResponse.json({ error: "Admin privileges required" }, { status: 403 });
  const { id } = await params;
  getDb().prepare("DELETE FROM enquiries WHERE id = ?").run(Number(id));
  return NextResponse.json({ ok: true });
}
