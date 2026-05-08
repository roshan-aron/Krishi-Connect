import { NextResponse } from "next/server";
import { getRecommendedProducts, getTrendingProducts, getUserById } from "@/lib/store";

function parseToken(authHeader: string | null): string | null {
  if (!authHeader?.startsWith("Bearer ")) return null;
  const decoded = Buffer.from(authHeader.slice(7), "base64").toString("utf8");
  return decoded.split(":")[0];
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const limit = Number(searchParams.get("limit")) || 6;
  let location = searchParams.get("location") || "";

  // Try to get location from user token
  if (!location) {
    const userId = parseToken(request.headers.get("authorization"));
    if (userId) {
      const user = getUserById(userId);
      location = user?.location || "";
    }
  }

  const recommended = getRecommendedProducts(location, limit);
  const trending = getTrendingProducts(location, limit);

  return NextResponse.json({ recommended, trending });
}
