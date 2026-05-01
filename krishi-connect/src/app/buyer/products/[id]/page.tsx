"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import Navbar from "@/components/Navbar";
import { DEMO_PRODUCTS } from "@/lib/db";
import {
  ArrowLeft, Phone, MapPin, Shield, ShoppingCart, CreditCard,
  Smartphone, Building2, CheckCircle, X, Star, User, ExternalLink,
} from "lucide-react";
import Link from "next/link";
import toast from "react-hot-toast";

const CATEGORY_EMOJI: Record<string, string> = {
  vegetables: "🥬", fruits: "🍎", grains: "🌾", pulses: "🫘", others: "🌿",
};
const CATEGORY_BG: Record<string, string> = {
  vegetables: "from-green-100 to-emerald-50",
  fruits: "from-red-100 to-orange-50",
  grains: "from-yellow-100 to-amber-50",
  pulses: "from-amber-100 to-yellow-50",
  others: "from-teal-100 to-cyan-50",
};

type PaymentMethod = "upi" | "card" | "netbanking";

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const [showPayment, setShowPayment] = useState(false);
  const [payMethod, setPayMethod] = useState<PaymentMethod>("upi");
  const [upiId, setUpiId] = useState("");
  const [card, setCard] = useState({ number: "", expiry: "", cvv: "", name: "" });
  const [selectedBank, setSelectedBank] = useState("");
  const [paying, setPaying] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  useEffect(() => {
    if (!isLoading && !user) router.push("/login");
  }, [user, isLoading, router]);

  const product = DEMO_PRODUCTS.find((p) => p.id === id);

  if (!isLoading && !product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-5xl mb-4">😕</p>
          <p className="text-gray-600 mb-4">Product not found.</p>
          <Link href="/buyer/products" className="text-green-700 font-medium hover:underline">Browse products</Link>
        </div>
      </div>
    );
  }
  if (!product) return null;

  const total = product.price * quantity;
  const isFarmer = user?.role === "farmer";

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (payMethod === "upi" && !upiId) { toast.error("Enter your UPI ID"); return; }
    if (payMethod === "card" && (!card.number || !card.expiry || !card.cvv || !card.name)) {
      toast.error("Fill all card details"); return;
    }
    if (payMethod === "netbanking" && !selectedBank) { toast.error("Select your bank"); return; }
    setPaying(true);
    await new Promise((r) => setTimeout(r, 2200));
    setPaying(false);
    setOrderSuccess(true);
    setTimeout(() => {
      setShowPayment(false);
      setOrderSuccess(false);
      toast.success(`Order placed! ₹${total.toLocaleString("en-IN")} paid successfully.`);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <Link href={isFarmer ? "/farmer/dashboard" : "/buyer/products"}
          className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-800 mb-6 text-sm font-medium">
          <ArrowLeft className="w-4 h-4" /> {isFarmer ? "Back to Dashboard" : "Back to Products"}
        </Link>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Left: image + seller info */}
          <div className="lg:col-span-2 space-y-4">
            <div className={`bg-gradient-to-br ${CATEGORY_BG[product.category] || "from-green-50 to-emerald-100"} rounded-2xl h-72 flex items-center justify-center shadow-inner relative overflow-hidden`}>
              <span className="text-[130px] drop-shadow-2xl">{CATEGORY_EMOJI[product.category]}</span>
              {product.grade && (
                <div className={`absolute top-4 right-4 px-3 py-1.5 rounded-full text-sm font-bold shadow-md flex items-center gap-1 ${
                  product.grade === "A" ? "grade-a" : product.grade === "B" ? "grade-b" : "grade-c"
                }`}>
                  <Star className="w-4 h-4" /> AI Grade {product.grade}
                </div>
              )}
              <div className={`absolute bottom-4 left-4 px-3 py-1 rounded-full text-xs font-bold ${
                product.inStock ? "bg-green-500 text-white" : "bg-gray-400 text-white"
              }`}>
                {product.inStock ? "In Stock" : "Out of Stock"}
              </div>
            </div>

            {/* Thumbnail row */}
            <div className="grid grid-cols-3 gap-2">
              {[0, 1, 2].map((i) => (
                <div key={i} className={`bg-gradient-to-br ${CATEGORY_BG[product.category] || "from-green-50 to-emerald-100"} rounded-xl h-20 flex items-center justify-center cursor-pointer border-2 ${i === 0 ? "border-green-400" : "border-transparent"} hover:border-green-300 transition-colors`}>
                  <span className={`text-4xl ${i > 0 ? "opacity-60" : ""}`}>{CATEGORY_EMOJI[product.category]}</span>
                </div>
              ))}
            </div>

            {/* Seller info */}
            <div className="bg-white rounded-2xl border border-gray-100 p-5">
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">Seller Information</h3>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-full bg-green-gradient flex items-center justify-center text-white font-bold text-lg">
                  {product.farmerName.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-gray-900">{product.farmerName}</p>
                  <p className="text-xs text-green-600 font-medium flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" /> Verified Farmer
                  </p>
                </div>
              </div>
              <div className="space-y-2 text-sm text-gray-600 mb-4">
                <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-gray-400" />{product.farmerLocation}</div>
                <div className="flex items-center gap-2"><Phone className="w-4 h-4 text-gray-400" />{product.farmerPhone}</div>
                <div className="flex items-center gap-2"><Shield className="w-4 h-4 text-green-600" /><span className="text-green-700 font-medium">Land document verified</span></div>
              </div>
              <div className="flex gap-2">
                <Link href={`/farmer/${product.farmerId}`}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2.5 border border-green-200 text-green-700 rounded-xl text-sm font-semibold hover:bg-green-50 transition-colors">
                  <User className="w-4 h-4" /> View Profile
                </Link>
                <Link href="/chat"
                  className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-green-50 text-green-700 rounded-xl text-sm font-semibold hover:bg-green-100 transition-colors">
                  💬 Message
                </Link>
              </div>
            </div>
          </div>

          {/* Right: product details */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <div className="flex flex-wrap items-start gap-3 mb-2">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide capitalize bg-gray-100 px-2 py-1 rounded-lg">{product.category}</span>
                {product.grade && (
                  <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                    product.grade === "A" ? "grade-a" : product.grade === "B" ? "grade-b" : "grade-c"
                  }`}>
                    AI Graded — Grade {product.grade}
                  </span>
                )}
              </div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">{product.name}</h1>
              <p className="text-gray-500 text-sm mb-5 leading-relaxed">{product.description}</p>

              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center p-4 bg-green-50 rounded-xl border border-green-100">
                  <p className="text-2xl font-extrabold text-green-700">₹{product.price}</p>
                  <p className="text-xs text-gray-500 mt-0.5">per {product.unit}</p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-xl border border-blue-100">
                  <p className="text-2xl font-extrabold text-blue-700">{product.quantity}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{product.unit} available</p>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-xl border border-purple-100">
                  <p className="text-2xl font-extrabold text-purple-700">{product.grade || "—"}</p>
                  <p className="text-xs text-gray-500 mt-0.5">AI Grade</p>
                </div>
              </div>

              {/* FARMER: View Only notice */}
              {isFarmer && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 text-center">
                  <p className="text-3xl mb-2">👁️</p>
                  <p className="text-amber-800 font-bold">View Only — Farmers Cannot Purchase</p>
                  <p className="text-amber-700 text-sm mt-1">
                    You are logged in as a Farmer. To buy products, please sign in with a Buyer account.
                  </p>
                </div>
              )}

              {/* BUYER: Purchase flow */}
              {!isFarmer && (
                <>
                  <div className="flex items-center gap-4 mb-5 flex-wrap">
                    <span className="text-sm font-medium text-gray-700">Quantity ({product.unit}):</span>
                    <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                      <button onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-10 h-10 hover:bg-gray-100 transition-colors text-lg font-medium flex items-center justify-center">−</button>
                      <span className="px-5 py-2 font-semibold text-gray-900 border-x border-gray-200 min-w-[50px] text-center">{quantity}</span>
                      <button onClick={() => setQuantity(Math.min(product.quantity, quantity + 1))}
                        className="w-10 h-10 hover:bg-gray-100 transition-colors text-lg font-medium flex items-center justify-center">+</button>
                    </div>
                    <span className="text-green-700 font-bold text-lg">= ₹{(product.price * quantity).toLocaleString("en-IN")}</span>
                  </div>

                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-3 mb-5 flex items-center gap-3">
                    <User className="w-5 h-5 text-blue-600 flex-shrink-0" />
                    <p className="text-sm text-blue-800">
                      See all products from this farmer?{" "}
                      <Link href={`/farmer/${product.farmerId}`} className="font-semibold hover:underline inline-flex items-center gap-1">
                        View {product.farmerName}&apos;s Profile <ExternalLink className="w-3 h-3" />
                      </Link>
                    </p>
                  </div>

                  <button
                    id="buy-now-btn"
                    onClick={() => setShowPayment(true)}
                    disabled={!product.inStock}
                    className="w-full flex items-center justify-center gap-2 bg-green-gradient text-white py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-all shadow-lg shadow-green-200 disabled:opacity-50 disabled:cursor-not-allowed pulse-green">
                    <ShoppingCart className="w-5 h-5" /> Buy Now — ₹{total.toLocaleString("en-IN")}
                  </button>
                  {!product.inStock && (
                    <p className="text-center text-red-500 text-sm mt-2">This product is currently out of stock.</p>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Payment Modal — buyers only */}
      {showPayment && !isFarmer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => !paying && setShowPayment(false)}></div>
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 animate-fadeIn">
            {orderSuccess ? (
              <div className="text-center py-6">
                <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Order Placed!</h3>
                <p className="text-gray-500 text-sm">₹{total.toLocaleString("en-IN")} paid via {payMethod.toUpperCase()}</p>
                <p className="text-green-600 text-sm font-medium mt-2">The farmer will be notified immediately.</p>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Complete Payment</h3>
                    <p className="text-green-700 font-bold text-xl">₹{total.toLocaleString("en-IN")}</p>
                  </div>
                  <button onClick={() => !paying && setShowPayment(false)}
                    className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-2 mb-5">
                  {[
                    { key: "upi", label: "UPI", icon: Smartphone },
                    { key: "card", label: "Card", icon: CreditCard },
                    { key: "netbanking", label: "Net Banking", icon: Building2 },
                  ].map(({ key, label, icon: Icon }) => (
                    <button key={key} onClick={() => setPayMethod(key as PaymentMethod)}
                      className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 text-sm font-semibold transition-all ${
                        payMethod === key ? "border-green-400 bg-green-50 text-green-800" : "border-gray-100 text-gray-600 hover:border-gray-200"
                      }`}>
                      <Icon className="w-5 h-5" />{label}
                    </button>
                  ))}
                </div>

                <form onSubmit={handlePayment} className="space-y-4">
                  {payMethod === "upi" && (
                    <div>
                      <label className="text-sm font-medium text-gray-700 block mb-1.5">UPI ID</label>
                      <input value={upiId} onChange={(e) => setUpiId(e.target.value)} placeholder="name@paytm / name@ybl / name@upi"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 text-sm" />
                      <p className="text-xs text-gray-400 mt-1">Supports PhonePe, GPay, Paytm, BHIM</p>
                    </div>
                  )}
                  {payMethod === "card" && (
                    <div className="space-y-3">
                      <input value={card.name} onChange={(e) => setCard({ ...card, name: e.target.value })} placeholder="Cardholder Name"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 text-sm" />
                      <input value={card.number} onChange={(e) => setCard({ ...card, number: e.target.value.replace(/\D/g, "").slice(0, 16) })} placeholder="Card Number (16 digits)"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 text-sm" />
                      <div className="grid grid-cols-2 gap-3">
                        <input value={card.expiry} onChange={(e) => setCard({ ...card, expiry: e.target.value })} placeholder="MM/YY"
                          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 text-sm" />
                        <input value={card.cvv} onChange={(e) => setCard({ ...card, cvv: e.target.value.slice(0, 3) })} placeholder="CVV"
                          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 text-sm" />
                      </div>
                    </div>
                  )}
                  {payMethod === "netbanking" && (
                    <div>
                      <label className="text-sm font-medium text-gray-700 block mb-1.5">Select Bank</label>
                      <select value={selectedBank} onChange={(e) => setSelectedBank(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 text-sm bg-white">
                        <option value="">Choose your bank</option>
                        {["State Bank of India","HDFC Bank","ICICI Bank","Axis Bank","Punjab National Bank","Bank of Baroda","Kotak Mahindra Bank","Canara Bank","Union Bank of India","Indian Bank"].map((b) => (
                          <option key={b} value={b}>{b}</option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div className="bg-gray-50 rounded-xl p-4 space-y-2 text-sm">
                    <div className="flex justify-between"><span className="text-gray-600">{product.name} × {quantity} {product.unit}</span><span className="font-medium">₹{total.toLocaleString("en-IN")}</span></div>
                    <div className="flex justify-between text-xs text-gray-400"><span>Platform fee</span><span>Free</span></div>
                    <div className="flex justify-between text-xs text-gray-400"><span>Delivery</span><span>Negotiable with seller</span></div>
                    <div className="flex justify-between font-bold border-t border-gray-200 pt-2"><span>Total</span><span className="text-green-700">₹{total.toLocaleString("en-IN")}</span></div>
                  </div>

                  <button type="submit" id="pay-now-btn" disabled={paying}
                    className="w-full flex items-center justify-center gap-2 bg-green-gradient text-white py-4 rounded-xl font-bold hover:opacity-90 transition-all disabled:opacity-60 shadow-lg shadow-green-200">
                    {paying ? (
                      <><div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div> Processing...</>
                    ) : (
                      <><CheckCircle className="w-5 h-5" /> Pay ₹{total.toLocaleString("en-IN")} Now</>
                    )}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
