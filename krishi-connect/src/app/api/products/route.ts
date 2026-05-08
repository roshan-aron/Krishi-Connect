import { NextResponse } from "next/server";
import { prisma, isDatabaseAvailable } from "@/lib/prisma";
import { getProducts as storeGetProducts, createProduct as storeCreateProduct, getUserById as storeGetUser } from "@/lib/store";



function parseToken(authHeader: string | null): string | null {
  if (!authHeader?.startsWith("Bearer ")) return null;
  const decoded = Buffer.from(authHeader.slice(7), "base64").toString("utf8");
  return decoded.split(":")[0];
}

function mapDbProduct(p: { id: string; farmerId: string; farmerName: string; farmerLocation: string; farmerPhone: string; name: string; category: string; quantity: number; unit: string; price: number; images: string; grade: string | null; description: string | null; inStock: boolean; createdAt: Date; updatedAt: Date }) {
  return {
    id: p.id,
    farmerId: p.farmerId,
    farmerName: p.farmerName,
    farmerLocation: p.farmerLocation,
    farmerPhone: p.farmerPhone,
    name: p.name,
    category: p.category.toLowerCase(),
    quantity: p.quantity,
    unit: p.unit,
    price: p.price,
    images: JSON.parse(p.images || "[]"),
    grade: p.grade,
    description: p.description,
    inStock: p.inStock,
    createdAt: p.createdAt.toISOString(),
  };
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const search = searchParams.get("search");
  const grade = searchParams.get("grade");
  const farmerId = searchParams.get("farmerId");

  const useDB = await isDatabaseAvailable();

  if (useDB) {
    const where: Record<string, unknown> = {};
    if (category && category !== "all") where.category = category.toUpperCase();
    if (grade && grade !== "all") where.grade = grade.toUpperCase();
    if (farmerId) where.farmerId = farmerId;
    if (search) {
      where.OR = [
        { name: { contains: search } },
        { description: { contains: search } },
        { farmerName: { contains: search } },
        { farmerLocation: { contains: search } },
      ];
    }

    const products = await prisma.product.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });

    const mapped = products.map(mapDbProduct);
    return NextResponse.json({ products: mapped, total: mapped.length });
  }

  // Fallback
  const products = storeGetProducts({
    category: category || undefined,
    search: search || undefined,
    grade: grade || undefined,
    farmerId: farmerId || undefined,
  });
  return NextResponse.json({ products, total: products.length });
}

export async function POST(request: Request) {
  try {
    const userId = parseToken(request.headers.get("authorization"));
    if (!userId) return NextResponse.json({ error: "Authentication required." }, { status: 401 });

    const body = await request.json();
    const { name, category, quantity, unit, price, images, grade, description, inStock } = body;

    if (!name || !category || !quantity || !price) {
      return NextResponse.json({ error: "Name, category, quantity and price are required." }, { status: 400 });
    }

    const useDB = await isDatabaseAvailable();

    if (useDB) {
      const farmer = await prisma.user.findUnique({ where: { id: userId } });
      if (!farmer || farmer.role !== "FARMER") {
        return NextResponse.json({ error: "Only farmers can list products." }, { status: 403 });
      }

      const newProduct = await prisma.product.create({
        data: {
          farmerId: farmer.id,
          farmerName: farmer.name,
          farmerLocation: farmer.location || "",
          farmerPhone: farmer.phone,
          name,
          category: category.toUpperCase() as "VEGETABLES" | "FRUITS" | "GRAINS" | "PULSES" | "OTHERS",
          quantity: Number(quantity),
          unit: unit || "kg",
          price: Number(price),
          images: JSON.stringify(images || []),
          grade: grade ? grade.toUpperCase() as "A" | "B" | "C" : null,
          description: description || "",
          inStock: inStock !== false,
        },
      });

      return NextResponse.json({ success: true, product: mapDbProduct(newProduct) }, { status: 201 });
    }

    // Fallback
    const farmer = storeGetUser(userId);
    if (!farmer || farmer.role !== "farmer") {
      return NextResponse.json({ error: "Only farmers can list products." }, { status: 403 });
    }
    const newProduct = storeCreateProduct({
      farmerId: farmer.id,
      farmerName: farmer.name,
      farmerLocation: farmer.location,
      farmerPhone: farmer.phone,
      name, category, quantity: Number(quantity),
      unit: unit || "kg", price: Number(price),
      images: images || [], grade: grade || null,
      description: description || "", inStock: true,
    });
    return NextResponse.json({ success: true, product: newProduct }, { status: 201 });
  } catch (e) {
    console.error("Product POST error:", e);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
