import { NextResponse } from "next/server";
import { getOrders, createOrder, getUserById, getProductById } from "@/lib/store";

function parseToken(authHeader: string | null): string | null {
  if (!authHeader?.startsWith("Bearer ")) return null;
  const decoded = Buffer.from(authHeader.slice(7), "base64").toString("utf8");
  return decoded.split(":")[0];
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("userId");
  const role = searchParams.get("role");

  const filters: { buyerId?: string; sellerId?: string } = {};
  if (userId && role === "buyer") filters.buyerId = userId;
  else if (userId && role === "farmer") filters.sellerId = userId;

  // Fallback: if no userId, try to get from token
  if (!userId) {
    const tokenUserId = parseToken(request.headers.get("authorization"));
    if (tokenUserId) {
      const user = getUserById(tokenUserId);
      if (user?.role === "buyer") filters.buyerId = tokenUserId;
      else if (user?.role === "farmer") filters.sellerId = tokenUserId;
    }
  }

  const orders = getOrders(filters);
  console.log(`[GET ORDERS] Returning ${orders.length} orders for buyer ${userId}`);
  return NextResponse.json({ orders });
}

export async function POST(request: Request) {
  try {
    const userId = parseToken(request.headers.get("authorization"));
    if (!userId) return NextResponse.json({ error: "Authentication required." }, { status: 401 });

    const buyer = getUserById(userId);
    if (!buyer || buyer.role !== "buyer") {
      return NextResponse.json({ error: "Only buyers can place orders." }, { status: 403 });
    }

    const body = await request.json();
    const { productId, quantity, paymentMethod, paymentId, deliveryAddress } = body;

    if (!productId || !quantity || !paymentMethod) {
      return NextResponse.json({ error: "Product, quantity and payment method required." }, { status: 400 });
    }

    const product = getProductById(productId);
    if (!product) return NextResponse.json({ error: "Product not found." }, { status: 404 });

    const seller = getUserById(product.farmerId);
    const total = product.price * Number(quantity);

    const order = createOrder({
      buyerId: buyer.id,
      buyerName: buyer.name,
      sellerId: product.farmerId,
      sellerName: seller?.name || product.farmerName,
      productId: product.id,
      productName: product.name,
      productImage: product.images?.[0] || "",
      quantity: Number(quantity),
      unit: product.unit,
      unitPrice: product.price,
      total,
      status: "placed",
      paymentMethod,
      paymentId: paymentId || `pay_${Date.now()}`,
      deliveryAddress: deliveryAddress || buyer.location || "",
    });

    console.log(`[POST ORDER] Created order ${order.id}. Total orders in store: ${getOrders().length}`);
    return NextResponse.json({ success: true, order }, { status: 201 });
  } catch (e) {
    console.error("Order POST error:", e);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
