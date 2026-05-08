import { NextResponse } from "next/server";
import { prisma, isDatabaseAvailable } from "@/lib/prisma";
import { getUserByPhone as storeGetByPhone } from "@/lib/store";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { phone, password, role } = body;

    if (!phone || !password) {
      return NextResponse.json({ error: "Phone and password are required." }, { status: 400 });
    }

    const useDB = await isDatabaseAvailable();

    if (useDB) {
      const user = await prisma.user.findUnique({ where: { phone } });
      if (!user) return NextResponse.json({ error: "No account found with this phone number. Please register first." }, { status: 404 });
      if (user.password !== password) return NextResponse.json({ error: "Incorrect password. Please try again." }, { status: 401 });
      const userRole = user.role.toLowerCase();
      if (role && userRole !== role) return NextResponse.json({ error: `This account is registered as a ${userRole}. Please select the correct role.` }, { status: 403 });
      const { password: _, ...safeUser } = user;
      const token = Buffer.from(`${user.id}:${user.phone}`).toString("base64");
      return NextResponse.json({ success: true, user: { ...safeUser, role: userRole }, token });
    }

    // Fallback: in-memory
    const user = storeGetByPhone(phone);
    if (!user) return NextResponse.json({ error: "No account found with this phone number. Please register first." }, { status: 404 });
    if (user.passwordHash !== password) return NextResponse.json({ error: "Incorrect password. Please try again." }, { status: 401 });
    if (role && user.role !== role) return NextResponse.json({ error: `This account is registered as a ${user.role}. Please select the correct role.` }, { status: 403 });
    const { passwordHash: _, ...safeUser } = user;
    const token = Buffer.from(`${user.id}:${user.phone}`).toString("base64");
    return NextResponse.json({ success: true, user: safeUser, token });
  } catch (e) {
    console.error("[login]", e);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
