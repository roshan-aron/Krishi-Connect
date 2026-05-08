import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { amount, productName, buyerId, paymentMethod, upiId, cardLast4 } = await request.json();

  // Simulate payment processing delay
  await new Promise((r) => setTimeout(r, 800));

  const txnId = `txn_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

  let methodLabel = paymentMethod || "UPI";
  let details = "";
  if (paymentMethod === "upi" && upiId) {
    details = `UPI ID: ${upiId}`;
    methodLabel = "UPI";
  } else if (paymentMethod === "card" && cardLast4) {
    details = `Card ending ****${cardLast4}`;
    methodLabel = "Card";
  } else if (paymentMethod === "cod") {
    details = "Cash on Delivery";
    methodLabel = "COD";
  } else if (paymentMethod === "netbanking") {
    details = "Net Banking Transfer";
    methodLabel = "Net Banking";
  }

  const demoOrder = {
    id: `order_demo_${Date.now()}`,
    amount: amount * 100,
    currency: "INR",
    receipt: `rcpt_${buyerId}_${Date.now()}`,
    status: paymentMethod === "cod" ? "confirmed" : "paid",
    notes: { product: productName },
  };

  return NextResponse.json({
    success: true,
    order: demoOrder,
    transactionId: txnId,
    paymentMethod: methodLabel,
    paymentDetails: details,
    keyId: process.env.RAZORPAY_KEY_ID || "rzp_test_demo",
  });
}
