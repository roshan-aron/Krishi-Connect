import { NextResponse } from "next/server";
import { prisma, isDatabaseAvailable } from "@/lib/prisma";
import { store } from "@/lib/store";

export async function GET() {
  try {
    const useDB = await isDatabaseAvailable();
    if (useDB) {
      const [farmers, buyers, products, messages] = await Promise.all([
        prisma.user.count({ where: { role: "FARMER" } }),
        prisma.user.count({ where: { role: "BUYER" } }),
        prisma.product.count(),
        prisma.message.count(),
      ]);
      return NextResponse.json({ farmers, buyers, products, messages, database: "mysql" });
    }
    return NextResponse.json({
      farmers: store.users.filter((u) => u.role === "farmer").length,
      buyers: store.users.filter((u) => u.role === "buyer").length,
      products: store.products.length,
      messages: store.messages.length,
      database: "memory",
    });
  } catch {
    return NextResponse.json({ farmers: 0, buyers: 0, products: 0, messages: 0, database: "error" });
  }
}
