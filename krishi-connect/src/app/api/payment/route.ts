import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { amount, productName, buyerId } = await request.json();

  // Demo payment order — in production call Razorpay.orders.create()
  const demoOrder = {
    id: `order_demo_${Date.now()}`,
    amount: amount * 100, // paise
    currency: "INR",
    receipt: `rcpt_${buyerId}_${Date.now()}`,
    status: "created",
    notes: { product: productName },
  };

  return NextResponse.json({
    success: true,
    order: demoOrder,
    keyId: process.env.RAZORPAY_KEY_ID || "rzp_test_demo",
  });
}
