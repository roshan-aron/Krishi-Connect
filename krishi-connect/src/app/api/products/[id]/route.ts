import { NextResponse } from "next/server";
import { prisma, isDatabaseAvailable } from "@/lib/prisma";
import { getProductById as storeGetById } from "@/lib/store";

function mapDbProduct(p: { id: string; farmerId: string; farmerName: string; farmerLocation: string; farmerPhone: string; name: string; category: string; quantity: number; unit: string; price: number; images: string; grade: string | null; description: string | null; inStock: boolean; createdAt: Date; updatedAt: Date }) {
  return { ...p, category: p.category.toLowerCase(), images: JSON.parse(p.images || "[]"), createdAt: p.createdAt.toISOString() };
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const useDB = await isDatabaseAvailable();

  if (useDB) {
    const product = await prisma.product.findUnique({ where: { id } });
    if (!product) return NextResponse.json({ error: "Product not found." }, { status: 404 });
    return NextResponse.json({ product: mapDbProduct(product) });
  }

  const product = storeGetById(id);
  if (!product) return NextResponse.json({ error: "Product not found." }, { status: 404 });
  return NextResponse.json({ product });
}
