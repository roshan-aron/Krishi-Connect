import { NextResponse } from "next/server";
import { DEMO_SCHEMES } from "@/lib/db";

export async function POST(request: Request) {
  const { location, landSize, crops } = await request.json();

  const state = (location || "").toLowerCase();
  const land = parseFloat(landSize) || 0;
  const cropList: string[] = crops || [];

  // AI rule-engine: score each scheme by relevance
  const scored = DEMO_SCHEMES.map((scheme) => {
    let score = 0;

    // State match
    if (scheme.states.includes("all")) score += 1;
    else if (scheme.states.some((s) => state.includes(s.toLowerCase()))) score += 3;

    // Land size match
    if (scheme.minLand !== undefined && scheme.maxLand !== undefined) {
      if (land >= scheme.minLand && land <= scheme.maxLand) score += 2;
    } else {
      score += 1;
    }

    // Crop match
    if (scheme.crops.includes("all")) score += 1;
    else if (cropList.some((c) => scheme.crops.some((sc) => sc.toLowerCase().includes(c.toLowerCase())))) score += 3;

    return { ...scheme, relevanceScore: score };
  });

  const sorted = scored.sort((a, b) => b.relevanceScore - a.relevanceScore);
  return NextResponse.json({ schemes: sorted });
}

export async function GET() {
  return NextResponse.json({ schemes: DEMO_SCHEMES });
}
