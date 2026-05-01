import { NextResponse } from "next/server";
import { DEMO_ORDERS } from "@/lib/db";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("userId");
  const role = searchParams.get("role");

  let orders = [...DEMO_ORDERS];
  if (userId && role === "buyer") {
    orders = orders.filter((o) => o.buyerId === userId);
  } else if (userId && role === "farmer") {
    orders = orders.filter((o) => o.sellerId === userId);
  }

  return NextResponse.json({ orders });
}

export async function POST(request: Request) {
  const body = await request.json();
  const newOrder = {
    id: `ord_${Date.now()}`,
    ...body,
    status: "confirmed",
    createdAt: new Date().toISOString(),
  };
  return NextResponse.json({ success: true, order: newOrder });
}
