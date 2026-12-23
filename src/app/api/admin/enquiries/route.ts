import { NextRequest, NextResponse } from "next/server";
import { requireAuth } from "@/lib/auth";
import { listEnquiries } from "@/lib/repository";

export async function GET(req: NextRequest) {
  const session = await requireAuth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const status = req.nextUrl.searchParams.get("status") || undefined;
  return NextResponse.json({ enquiries: listEnquiries(status) });
}
