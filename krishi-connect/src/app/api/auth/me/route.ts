import { NextResponse } from "next/server";
import { prisma, isDatabaseAvailable } from "@/lib/prisma";
import { getUserById as storeGetById } from "@/lib/store";

function parseToken(authHeader: string | null): string | null {
  if (!authHeader?.startsWith("Bearer ")) return null;
  try {
    const decoded = Buffer.from(authHeader.slice(7), "base64").toString("utf8");
    return decoded.split(":")[0];
  } catch { return null; }
}

export async function GET(request: Request) {
  try {
    const userId = parseToken(request.headers.get("authorization"));
    if (!userId) return NextResponse.json({ error: "No token provided." }, { status: 401 });

    const useDB = await isDatabaseAvailable();

    if (useDB) {
      const user = await prisma.user.findUnique({ where: { id: userId } });
      if (!user) return NextResponse.json({ error: "User not found." }, { status: 404 });
      const { password: _, ...safeUser } = user;
      return NextResponse.json({ user: { ...safeUser, role: user.role.toLowerCase() } });
    }

    const user = storeGetById(userId);
    if (!user) return NextResponse.json({ error: "User not found." }, { status: 404 });
    const { passwordHash: _, ...safeUser } = user;
    return NextResponse.json({ user: safeUser });
  } catch (e) {
    console.error("[me]", e);
    return NextResponse.json({ error: "Invalid token." }, { status: 401 });
  }
}
