import { NextResponse } from "next/server";
import { prisma, isDatabaseAvailable } from "@/lib/prisma";
import { getMessages as storeGetMsgs, createMessage as storeCreateMsg, markMessagesRead as storeMarkRead, getUserById as storeGetUser } from "@/lib/store";

function parseToken(authHeader: string | null): string | null {
  if (!authHeader?.startsWith("Bearer ")) return null;
  try { return Buffer.from(authHeader.slice(7), "base64").toString("utf8").split(":")[0]; } catch { return null; }
}

function mapMsg(m: { id: string; fromId: string; toId: string; fromName: string; message: string; read: boolean; createdAt: Date }) {
  return { ...m, timestamp: m.createdAt.toISOString() };
}

export async function GET(request: Request) {
  try {
    const userId = parseToken(request.headers.get("authorization"));
    if (!userId) return NextResponse.json({ error: "Authentication required." }, { status: 401 });

    const { searchParams } = new URL(request.url);
    const withUserId = searchParams.get("with");
    if (!withUserId) return NextResponse.json({ error: "?with=userId required." }, { status: 400 });

    const useDB = await isDatabaseAvailable();

    if (useDB) {
      await prisma.message.updateMany({
        where: { fromId: withUserId, toId: userId, read: false },
        data: { read: true },
      });
      const messages = await prisma.message.findMany({
        where: { OR: [{ fromId: userId, toId: withUserId }, { fromId: withUserId, toId: userId }] },
        orderBy: { createdAt: "asc" },
      });
      return NextResponse.json({ messages: messages.map(mapMsg) });
    }

    storeMarkRead(withUserId, userId);
    const messages = storeGetMsgs(userId, withUserId);
    return NextResponse.json({ messages });
  } catch (e) {
    console.error("[messages GET]", e);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const userId = parseToken(request.headers.get("authorization"));
    if (!userId) return NextResponse.json({ error: "Authentication required." }, { status: 401 });

    const body = await request.json();
    const { toId, message } = body;
    if (!toId || !message?.trim()) return NextResponse.json({ error: "toId and message are required." }, { status: 400 });

    const useDB = await isDatabaseAvailable();

    if (useDB) {
      const sender = await prisma.user.findUnique({ where: { id: userId } });
      if (!sender) return NextResponse.json({ error: "User not found." }, { status: 404 });
      const newMsg = await prisma.message.create({
        data: { fromId: userId, toId, fromName: sender.name, message: message.trim(), read: false },
      });
      return NextResponse.json({ success: true, message: mapMsg(newMsg) }, { status: 201 });
    }

    const sender = storeGetUser(userId);
    if (!sender) return NextResponse.json({ error: "User not found." }, { status: 404 });
    const newMsg = storeCreateMsg({ fromId: userId, toId, fromName: sender.name, message: message.trim(), timestamp: new Date().toISOString(), read: false });
    return NextResponse.json({ success: true, message: newMsg }, { status: 201 });
  } catch (e) {
    console.error("[messages POST]", e);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
