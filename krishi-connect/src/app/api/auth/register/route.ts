import { NextResponse } from "next/server";
import { prisma, isDatabaseAvailable } from "@/lib/prisma";
import { getUserByPhone as storeGetByPhone, createUser as storeCreate } from "@/lib/store";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, email, password, role, location } = body;

    if (!name || !phone || !password || !role) {
      return NextResponse.json({ error: "Name, phone, password and role are required." }, { status: 400 });
    }
    if (phone.length < 10) {
      return NextResponse.json({ error: "Enter a valid 10-digit phone number." }, { status: 400 });
    }
    if (password.length < 6) {
      return NextResponse.json({ error: "Password must be at least 6 characters." }, { status: 400 });
    }

    const useDB = await isDatabaseAvailable();

    if (useDB) {
      const existing = await prisma.user.findUnique({ where: { phone } });
      if (existing) {
        return NextResponse.json({ error: "Phone number already registered. Please login." }, { status: 409 });
      }
      const newUser = await prisma.user.create({
        data: { name, phone, email: email || null, password, role: role.toUpperCase() as "FARMER" | "BUYER", location: location || null },
      });
      const { password: _, ...safeUser } = newUser;
      const token = Buffer.from(`${newUser.id}:${newUser.phone}`).toString("base64");
      return NextResponse.json({ success: true, user: { ...safeUser, role: newUser.role.toLowerCase() }, token }, { status: 201 });
    }

    // Fallback: in-memory
    const existing = storeGetByPhone(phone);
    if (existing) {
      return NextResponse.json({ error: "Phone number already registered. Please login." }, { status: 409 });
    }
    const newUser = storeCreate({ name, phone, email, passwordHash: password, role, location: location || "" });
    const { passwordHash: _, ...safeUser } = newUser;
    const token = Buffer.from(`${newUser.id}:${newUser.phone}`).toString("base64");
    return NextResponse.json({ success: true, user: safeUser, token }, { status: 201 });
  } catch (e) {
    console.error("[register]", e);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
