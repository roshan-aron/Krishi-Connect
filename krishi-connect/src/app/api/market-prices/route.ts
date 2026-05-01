import { NextResponse } from "next/server";
import { MARKET_PRICES_FALLBACK } from "@/lib/db";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const state = searchParams.get("state");
  const commodity = searchParams.get("commodity");

  // Try Agmarknet / data.gov.in API
  // const API_URL = `https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070?api-key=YOUR_KEY&format=json&limit=50`;
  // const res = await fetch(API_URL, { next: { revalidate: 3600 } });

  // Fallback to demo data
  let prices = [...MARKET_PRICES_FALLBACK];
  if (state) prices = prices.filter((p) => p.state.toLowerCase().includes(state.toLowerCase()));
  if (commodity) prices = prices.filter((p) => p.commodity.toLowerCase().includes(commodity.toLowerCase()));

  return NextResponse.json({ prices, source: "demo", updatedAt: new Date().toISOString() });
}
