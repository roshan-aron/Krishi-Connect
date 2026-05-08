"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import Navbar from "@/components/Navbar";
import LocationAutocomplete from "@/components/LocationAutocomplete";
import { ArrowLeft, Phone, MapPin, Shield, CheckCircle, Star, User, ShoppingCart, CreditCard, Smartphone, Banknote, Building2, X, Truck, Loader2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";

interface Product {
  id: string; farmerId: string; farmerName: string; farmerLocation: string; farmerPhone: string;
  name: string; category: string; quantity: number; unit: string; price: number;
  images: string[]; grade: "A" | "B" | "C" | null; description?: string; createdAt: string; inStock: boolean;
}

const CATEGORY_EMOJI: Record<string, string> = { vegetables: "🥬", fruits: "🍎", grains: "🌾", pulses: "🫘", others: "🌿" };
const GRADE_STYLES: Record<string, string> = { A: "bg-emerald-100 text-emerald-800 border-emerald-300", B: "bg-yellow-100 text-yellow-800 border-yellow-300", C: "bg-red-100 text-red-800 border-red-300" };

type PaymentMethod = "upi" | "card" | "cod" | "netbanking";
type ModalStep = "details" | "processing" | "success";

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const { user, token, isLoading } = useAuth();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [imgError, setImgError] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [contactVisible, setContactVisible] = useState(false);
  // Payment modal
  const [showPayment, setShowPayment] = useState(false);
  const [payMethod, setPayMethod] = useState<PaymentMethod>("upi");
  const [upiId, setUpiId] = useState("");
  const [cardNum, setCardNum] = useState("");
  const [cardExp, setCardExp] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [deliveryAddr, setDeliveryAddr] = useState("");
  const [modalStep, setModalStep] = useState<ModalStep>("details");
  const [orderId, setOrderId] = useState("");
  const [txnId, setTxnId] = useState("");

  useEffect(() => { if (!isLoading && !user) router.push("/login"); }, [user, isLoading, router]);
  useEffect(() => {
    if (!id) return;
    fetch(`/api/products/${id}`).then((r) => r.json()).then((d) => { if (d.product) setProduct(d.product); })
      .catch(() => {}).finally(() => setLoading(false));
  }, [id]);
  useEffect(() => { if (user?.location) setDeliveryAddr(user.location); }, [user]);

  if (loading || isLoading) {
    return (<div className="min-h-screen bg-gray-50"><Navbar /><div className="max-w-6xl mx-auto px-4 py-8"><div className="grid lg:grid-cols-5 gap-8"><div className="lg:col-span-2 space-y-4"><div className="h-72 skeleton rounded-2xl" /><div className="h-32 skeleton rounded-2xl" /></div><div className="lg:col-span-3 space-y-4"><div className="h-8 skeleton rounded w-1/3" /><div className="h-6 skeleton rounded w-3/4" /><div className="h-24 skeleton rounded" /></div></div></div></div>);
  }
  if (!product) {
    return (<div className="min-h-screen flex items-center justify-center bg-gray-50"><Navbar /><div className="text-center"><p className="text-5xl mb-4">😕</p><p className="text-gray-600 mb-4">Product not found.</p><Link href="/buyer/products" className="text-green-700 font-medium hover:underline">Browse products</Link></div></div>);
  }

  const total = product.price * quantity;
  const isFarmer = user?.role === "farmer";
  const hasImage = product.images?.[0] && !imgError;

  const handleBuyNow = () => { setShowPayment(true); setModalStep("details"); };

  const handlePayment = async () => {
    if (payMethod === "upi" && !upiId.includes("@")) { toast.error("Enter a valid UPI ID"); return; }
    if (payMethod === "card" && (cardNum.length < 12 || !cardExp || !cardCvv)) { toast.error("Enter valid card details"); return; }
    if (!deliveryAddr.trim()) { toast.error("Enter delivery address"); return; }

    setModalStep("processing");
    try {
      // 1. Process payment
      const payRes = await fetch("/api/payment", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: total, productName: product.name, buyerId: user?.id, paymentMethod: payMethod, upiId, cardLast4: cardNum.slice(-4) }),
      });
      const payData = await payRes.json();

      // 2. Create order
      const orderRes = await fetch("/api/orders", {
        method: "POST", headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ productId: product.id, quantity, paymentMethod: payMethod, paymentId: payData.transactionId, deliveryAddress: deliveryAddr }),
      });
      const orderData = await orderRes.json();

      setOrderId(orderData.order?.id || "");
      setTxnId(payData.transactionId || "");
      setModalStep("success");
      toast.success("Order placed successfully! 🎉");
    } catch {
      toast.error("Payment failed. Please try again.");
      setModalStep("details");
    }
  };

  const PAY_METHODS: { key: PaymentMethod; label: string; icon: React.ElementType; desc: string }[] = [
    { key: "upi", label: "UPI", icon: Smartphone, desc: "Pay via Google Pay, PhonePe, Paytm" },
    { key: "card", label: "Card", icon: CreditCard, desc: "Debit / Credit Card" },
    { key: "cod", label: "COD", icon: Banknote, desc: "Cash on Delivery" },
    { key: "netbanking", label: "Net Banking", icon: Building2, desc: "Direct bank transfer" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <Link href={isFarmer ? "/farmer/dashboard" : "/buyer/products"} className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-800 mb-6 text-sm font-medium group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> {isFarmer ? "Back to Dashboard" : "Back to Products"}
        </Link>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Left: image + seller */}
          <div className="lg:col-span-2 space-y-4">
            <div className="relative h-72 rounded-2xl overflow-hidden shadow-lg bg-gradient-to-br from-green-50 to-emerald-100">
              {hasImage ? (<Image src={product.images[0]} alt={product.name} fill className="object-cover" onError={() => setImgError(true)} sizes="(max-width:1200px) 40vw, 33vw" />) : (<div className="w-full h-full flex items-center justify-center text-8xl">{CATEGORY_EMOJI[product.category] || "🌿"}</div>)}
              {product.grade && (<div className={`absolute top-4 right-4 px-3 py-1.5 rounded-full text-sm font-bold shadow-md flex items-center gap-1 border ${GRADE_STYLES[product.grade]}`}><Star className="w-3.5 h-3.5" /> AI Grade {product.grade}</div>)}
              <div className={`absolute bottom-4 left-4 px-3 py-1 rounded-full text-xs font-bold shadow-sm ${product.inStock ? "bg-green-500 text-white" : "bg-gray-500 text-white"}`}>{product.inStock ? "✓ In Stock" : "Out of Stock"}</div>
            </div>
            {/* Seller Card */}
            <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-4">Seller Information</h3>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-green-gradient flex items-center justify-center text-white font-bold text-lg shadow-sm">{product.farmerName.charAt(0)}</div>
                <div><p className="font-bold text-gray-900">{product.farmerName}</p><p className="text-xs text-green-600 font-medium flex items-center gap-1"><CheckCircle className="w-3 h-3" /> Verified Farmer</p></div>
              </div>
              <div className="space-y-2.5 text-sm text-gray-600 mb-4">
                <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-gray-400" /><span>{product.farmerLocation}</span></div>
                <div className="flex items-center gap-2"><Phone className="w-4 h-4 text-gray-400" />{contactVisible ? (<a href={`tel:${product.farmerPhone}`} className="text-green-700 font-bold hover:underline">+91 {product.farmerPhone}</a>) : (<button onClick={() => { setContactVisible(true); toast.success("Contact revealed!"); }} className="text-green-700 font-semibold hover:underline text-sm">Tap to reveal</button>)}</div>
                <div className="flex items-center gap-2"><Shield className="w-4 h-4 text-green-600" /><span className="text-green-700 font-medium">Land verified</span></div>
              </div>
              <div className="flex gap-2">
                <Link href={`/farmer/${product.farmerId}`} className="flex-1 flex items-center justify-center gap-1.5 py-2.5 border border-green-200 text-green-700 rounded-xl text-sm font-semibold hover:bg-green-50"><User className="w-4 h-4" /> Profile</Link>
                <Link href="/chat" className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-green-50 text-green-700 rounded-xl text-sm font-semibold hover:bg-green-100">💬 Message</Link>
              </div>
            </div>
          </div>

          {/* Right: details + buy */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <div className="flex flex-wrap items-start gap-2 mb-3">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide bg-gray-100 px-2.5 py-1 rounded-lg capitalize">{product.category}</span>
                {product.grade && (<span className={`px-3 py-1 rounded-full text-sm font-bold border ${GRADE_STYLES[product.grade]}`}>AI Grade {product.grade}</span>)}
              </div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">{product.name}</h1>
              <p className="text-gray-500 text-sm mb-6 leading-relaxed">{product.description}</p>

              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center p-4 bg-green-50 rounded-xl border border-green-100"><p className="text-2xl font-extrabold text-green-700">₹{product.price}</p><p className="text-xs text-gray-500 mt-0.5">per {product.unit}</p></div>
                <div className="text-center p-4 bg-blue-50 rounded-xl border border-blue-100"><p className="text-2xl font-extrabold text-blue-700">{product.quantity}</p><p className="text-xs text-gray-500 mt-0.5">{product.unit} available</p></div>
                <div className="text-center p-4 bg-purple-50 rounded-xl border border-purple-100"><p className="text-2xl font-extrabold text-purple-700">{product.grade || "—"}</p><p className="text-xs text-gray-500 mt-0.5">AI Grade</p></div>
              </div>

              {isFarmer && (<div className="bg-amber-50 border border-amber-200 rounded-xl p-5 text-center"><p className="text-3xl mb-2">👁️</p><p className="text-amber-800 font-bold">View Only — Farmers Cannot Purchase</p></div>)}

              {!isFarmer && (
                <>
                  {/* Quantity */}
                  <div className="flex items-center gap-4 mb-5 flex-wrap">
                    <span className="text-sm font-medium text-gray-700">Quantity ({product.unit}):</span>
                    <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                      <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-10 hover:bg-gray-100 text-lg font-medium flex items-center justify-center">−</button>
                      <span className="px-5 py-2 font-semibold text-gray-900 border-x border-gray-200 min-w-[50px] text-center">{quantity}</span>
                      <button onClick={() => setQuantity(Math.min(product.quantity, quantity + 1))} className="w-10 h-10 hover:bg-gray-100 text-lg font-medium flex items-center justify-center">+</button>
                    </div>
                    <span className="text-green-700 font-bold text-lg">= ₹{total.toLocaleString("en-IN")}</span>
                  </div>

                  {/* Buy Buttons */}
                  <div className="flex gap-3 mb-4">
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={handleBuyNow}
                      className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3.5 rounded-xl font-bold hover:from-green-500 hover:to-emerald-500 shadow-lg shadow-green-200 text-base">
                      <ShoppingCart className="w-5 h-5" /> Buy Now — ₹{total.toLocaleString("en-IN")}
                    </motion.button>
                  </div>

                  {/* Contact */}
                  <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                    <p className="text-sm text-gray-600 flex items-center gap-2"><Phone className="w-4 h-4" /> Or contact farmer directly to negotiate price & delivery</p>
                    {!contactVisible && (<button onClick={() => { setContactVisible(true); toast.success("Contact revealed!"); }} className="mt-2 text-green-700 font-semibold text-sm hover:underline">📞 Reveal Contact</button>)}
                    {contactVisible && (<a href={`tel:${product.farmerPhone}`} className="mt-2 inline-block text-green-700 font-bold text-sm">📞 +91 {product.farmerPhone}</a>)}
                  </div>
                </>
              )}
            </div>

            {/* Product details table */}
            <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm mt-4">
              <h3 className="font-bold text-gray-900 mb-3">Product Details</h3>
              <div className="space-y-2 text-sm">
                {[
                  { label: "Category", value: product.category.charAt(0).toUpperCase() + product.category.slice(1) },
                  { label: "Available", value: `${product.quantity} ${product.unit}` },
                  { label: "Price", value: `₹${product.price}/${product.unit}` },
                  { label: "AI Grade", value: product.grade ? `Grade ${product.grade}` : "Not graded" },
                  { label: "Listed On", value: new Date(product.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) },
                  { label: "Farmer", value: product.farmerName },
                  { label: "Location", value: product.farmerLocation },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between py-2 border-b border-gray-50"><span className="text-gray-500">{label}</span><span className="font-semibold text-gray-900 text-right">{value}</span></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Payment Modal ── */}
      <AnimatePresence>
        {showPayment && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => modalStep === "details" && setShowPayment(false)} />
            <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9 }} className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
              {/* Header */}
              <div className="sticky top-0 bg-white border-b border-gray-100 p-5 rounded-t-2xl flex items-center justify-between z-10">
                <h2 className="text-lg font-black text-gray-900">{modalStep === "success" ? "Order Confirmed! 🎉" : "Checkout"}</h2>
                {modalStep !== "processing" && (<button onClick={() => setShowPayment(false)} className="p-1 hover:bg-gray-100 rounded-lg"><X className="w-5 h-5" /></button>)}
              </div>

              <div className="p-5">
                {modalStep === "details" && (
                  <>
                    {/* Order Summary */}
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl mb-5">
                      {product.images?.[0] ? (<div className="w-14 h-14 rounded-lg overflow-hidden relative flex-shrink-0"><Image src={product.images[0]} alt={product.name} fill className="object-cover" /></div>) : (<div className="w-14 h-14 rounded-lg bg-green-100 flex items-center justify-center text-2xl flex-shrink-0">{CATEGORY_EMOJI[product.category]}</div>)}
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-gray-900 truncate">{product.name}</p>
                        <p className="text-sm text-gray-500">{quantity} {product.unit} × ₹{product.price}</p>
                      </div>
                      <p className="text-lg font-black text-green-700 flex-shrink-0">₹{total.toLocaleString("en-IN")}</p>
                    </div>

                    {/* Delivery Address */}
                    <div className="mb-5">
                      <label className="text-sm font-semibold text-gray-700 block mb-1.5">Delivery Address *</label>
                      <LocationAutocomplete value={deliveryAddr} onChange={setDeliveryAddr} placeholder="Enter delivery village/city" />
                    </div>

                    {/* Payment Method */}
                    <div className="mb-5">
                      <label className="text-sm font-semibold text-gray-700 block mb-3">Payment Method</label>
                      <div className="grid grid-cols-2 gap-2">
                        {PAY_METHODS.map((m) => (
                          <button key={m.key} onClick={() => setPayMethod(m.key)}
                            className={`flex items-center gap-2 p-3 rounded-xl border-2 text-left transition-all ${payMethod === m.key ? "border-green-500 bg-green-50" : "border-gray-200 hover:border-gray-300"}`}>
                            <m.icon className={`w-5 h-5 ${payMethod === m.key ? "text-green-600" : "text-gray-400"}`} />
                            <div><p className={`text-sm font-bold ${payMethod === m.key ? "text-green-700" : "text-gray-700"}`}>{m.label}</p><p className="text-xs text-gray-400">{m.desc}</p></div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Payment Details */}
                    {payMethod === "upi" && (
                      <div className="mb-5"><label className="text-sm font-medium text-gray-700 block mb-1.5">UPI ID *</label>
                        <input value={upiId} onChange={(e) => setUpiId(e.target.value)} placeholder="name@upi" className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400" /></div>
                    )}
                    {payMethod === "card" && (
                      <div className="space-y-3 mb-5">
                        <div><label className="text-sm font-medium text-gray-700 block mb-1">Card Number *</label><input value={cardNum} onChange={(e) => setCardNum(e.target.value.replace(/\D/g, "").slice(0, 16))} placeholder="1234 5678 9012 3456" className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400" /></div>
                        <div className="grid grid-cols-2 gap-3">
                          <div><label className="text-sm font-medium text-gray-700 block mb-1">Expiry *</label><input value={cardExp} onChange={(e) => setCardExp(e.target.value)} placeholder="MM/YY" maxLength={5} className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400" /></div>
                          <div><label className="text-sm font-medium text-gray-700 block mb-1">CVV *</label><input value={cardCvv} onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, "").slice(0, 3))} placeholder="•••" type="password" maxLength={3} className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400" /></div>
                        </div>
                      </div>
                    )}
                    {payMethod === "cod" && (<div className="p-3 bg-amber-50 border border-amber-200 rounded-xl mb-5 text-sm text-amber-800">💵 Pay cash when your order is delivered. ₹30 extra COD handling charge applies.</div>)}
                    {payMethod === "netbanking" && (<div className="p-3 bg-blue-50 border border-blue-200 rounded-xl mb-5 text-sm text-blue-800">🏦 You will be redirected to your bank's secure page to complete payment.</div>)}

                    {/* Total */}
                    <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-xl mb-5">
                      <span className="font-bold text-green-800">Total Amount</span>
                      <span className="text-2xl font-black text-green-700">₹{(payMethod === "cod" ? total + 30 : total).toLocaleString("en-IN")}</span>
                    </div>

                    <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }} onClick={handlePayment}
                      className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white py-4 rounded-xl font-bold text-base shadow-lg shadow-green-200">
                      {payMethod === "cod" ? "Place Order" : `Pay ₹${(payMethod === "cod" ? total + 30 : total).toLocaleString("en-IN")}`}
                    </motion.button>
                    <p className="text-xs text-gray-400 text-center mt-3">🔒 Secure payment · 100% safe</p>
                  </>
                )}

                {modalStep === "processing" && (
                  <div className="py-16 text-center">
                    <Loader2 className="w-12 h-12 text-green-600 animate-spin mx-auto mb-4" />
                    <p className="text-lg font-bold text-gray-900 mb-2">Processing Payment...</p>
                    <p className="text-gray-500 text-sm">Please wait while we confirm your payment</p>
                  </div>
                )}

                {modalStep === "success" && (
                  <div className="py-8 text-center">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5"><CheckCircle className="w-10 h-10 text-green-600" /></div>
                    <h3 className="text-xl font-black text-gray-900 mb-2">Order Placed Successfully!</h3>
                    <p className="text-gray-500 text-sm mb-6">Your order is on its way 🚚</p>
                    <div className="space-y-2 text-sm bg-gray-50 rounded-xl p-4 mb-6 text-left">
                      <div className="flex justify-between"><span className="text-gray-500">Order ID</span><span className="font-bold text-gray-900">{orderId}</span></div>
                      <div className="flex justify-between"><span className="text-gray-500">Transaction</span><span className="font-bold text-gray-900">{txnId}</span></div>
                      <div className="flex justify-between"><span className="text-gray-500">Amount</span><span className="font-bold text-green-700">₹{total.toLocaleString("en-IN")}</span></div>
                      <div className="flex justify-between"><span className="text-gray-500">Est. Delivery</span><span className="font-bold text-gray-900">{new Date(Date.now() + 3 * 86400000).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</span></div>
                    </div>
                    <div className="flex gap-3">
                      <button onClick={() => { setShowPayment(false); router.push("/buyer/orders"); }} className="flex-1 flex items-center justify-center gap-2 bg-green-600 text-white py-3 rounded-xl font-bold hover:bg-green-700"><Truck className="w-4 h-4" /> Track Order</button>
                      <button onClick={() => setShowPayment(false)} className="flex-1 py-3 border border-gray-200 rounded-xl font-bold text-gray-700 hover:bg-gray-50">Continue Shopping</button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
