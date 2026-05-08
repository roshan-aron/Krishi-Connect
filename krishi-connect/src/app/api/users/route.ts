import { NextResponse } from "next/server";
import { prisma, isDatabaseAvailable } from "@/lib/prisma";
import { store } from "@/lib/store";

function parseToken(authHeader: string | null): string | null {
  if (!authHeader?.startsWith("Bearer ")) return null;
  try { return Buffer.from(authHeader.slice(7), "base64").toString("utf8").split(":")[0]; } catch { return null; }
}

export async function GET(request: Request) {
  try {
    const userId = parseToken(request.headers.get("authorization"));
    if (!userId) return NextResponse.json({ error: "Authentication required." }, { status: 401 });

    const useDB = await isDatabaseAvailable();

    if (useDB) {
      const users = await prisma.user.findMany({
        where: { id: { not: userId } },
        select: { id: true, name: true, phone: true, role: true, location: true, createdAt: true },
        orderBy: { name: "asc" },
      });
      return NextResponse.json({
        users: users.map((u) => ({ ...u, role: u.role.toLowerCase(), createdAt: u.createdAt.toISOString() })),
      });
    }

    const users = store.users.filter((u) => u.id !== userId).map(({ passwordHash: _, ...u }) => u);
    return NextResponse.json({ users });
  } catch (e) {
    console.error("[users]", e);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
