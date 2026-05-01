import { NextResponse } from "next/server";
import { DEMO_PRODUCTS } from "@/lib/db";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const search = searchParams.get("search");
  const grade = searchParams.get("grade");
  const farmerId = searchParams.get("farmerId");

  let products = [...DEMO_PRODUCTS];

  if (category && category !== "all") {
    products = products.filter((p) => p.category === category);
  }
  if (search) {
    const q = search.toLowerCase();
    products = products.filter(
      (p) => p.name.toLowerCase().includes(q) || p.description?.toLowerCase().includes(q)
    );
  }
  if (grade) {
    products = products.filter((p) => p.grade === grade);
  }
  if (farmerId) {
    products = products.filter((p) => p.farmerId === farmerId);
  }

  return NextResponse.json({ products, total: products.length });
}

export async function POST(request: Request) {
  const body = await request.json();
  const newProduct = {
    id: `prod_${Date.now()}`,
    ...body,
    createdAt: new Date().toISOString(),
    inStock: true,
  };
  // In production: save to DB here
  return NextResponse.json({ success: true, product: newProduct });
}
