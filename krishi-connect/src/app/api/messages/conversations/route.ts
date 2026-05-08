import { NextResponse } from "next/server";
import { prisma, isDatabaseAvailable } from "@/lib/prisma";
import { getConversations as storeGetConvs } from "@/lib/store";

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
      const messages = await prisma.message.findMany({
        where: { OR: [{ fromId: userId }, { toId: userId }] },
        orderBy: { createdAt: "desc" },
      });

      const partnerMap = new Map<string, { lastMessage: string; lastTimestamp: string; unread: number }>();
      for (const msg of messages) {
        const partnerId = msg.fromId === userId ? msg.toId : msg.fromId;
        if (!partnerMap.has(partnerId)) {
          partnerMap.set(partnerId, { lastMessage: msg.message, lastTimestamp: msg.createdAt.toISOString(), unread: 0 });
        }
        if (msg.toId === userId && !msg.read) {
          partnerMap.get(partnerId)!.unread += 1;
        }
      }

      const partnerIds = Array.from(partnerMap.keys());
      const partners = await prisma.user.findMany({
        where: { id: { in: partnerIds } },
        select: { id: true, name: true, role: true, location: true },
      });

      const conversations = partners.map((p) => {
        const conv = partnerMap.get(p.id)!;
        return { partnerId: p.id, partnerName: p.name, partnerRole: p.role.toLowerCase(), partnerLocation: p.location || "", ...conv };
      }).sort((a, b) => new Date(b.lastTimestamp).getTime() - new Date(a.lastTimestamp).getTime());

      return NextResponse.json({ conversations });
    }

    return NextResponse.json({ conversations: storeGetConvs(userId) });
  } catch (e) {
    console.error("[conversations]", e);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
