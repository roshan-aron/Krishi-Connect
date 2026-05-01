"use client";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import Navbar from "@/components/Navbar";
import { DEMO_PRODUCTS, DEMO_FARMER_PROFILES, DEMO_USERS } from "@/lib/db";
import { Shield, CheckCircle, Phone, MapPin, Wheat, Star, ArrowLeft, MessageCircle, ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";

const CATEGORY_EMOJI: Record<string, string> = {
  vegetables: "🥬", fruits: "🍎", grains: "🌾", pulses: "🫘", others: "🌿",
};
const CATEGORY_BG: Record<string, string> = {
  vegetables: "from-green-100 to-emerald-50",
  fruits: "from-red-100 to-orange-50",
  grains: "from-yellow-100 to-amber-50",
  pulses: "from-brown-100 to-amber-100",
  others: "from-teal-100 to-cyan-50",
};

export default function FarmerPublicProfile() {
  const { id } = useParams<{ id: string }>();
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) router.push("/login");
  }, [user, isLoading, router]);

  const farmer = DEMO_USERS.find((u) => u.id === id) || DEMO_USERS.find((u) => u.role === "farmer");
  const profile = DEMO_FARMER_PROFILES.find((p) => p.userId === id) || DEMO_FARMER_PROFILES[0];
  const products = DEMO_PRODUCTS.filter((p) => p.farmerId === id || p.farmerId === "farmer_1");

  if (!farmer) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">Farmer profile not found.</p>
          <Link href="/buyer/products" className="text-green-700 font-medium">Back to products</Link>
        </div>
      </div>
    );
  }

  // Group products by category
  const byCategory = products.reduce<Record<string, typeof products>>((acc, p) => {
    if (!acc[p.category]) acc[p.category] = [];
    acc[p.category].push(p);
    return acc;
  }, {});

  const gradeACount = products.filter((p) => p.grade === "A").length;
  const avgPrice = products.length ? Math.round(products.reduce((s, p) => s + p.price, 0) / products.length) : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <Link href="/buyer/products" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-800 mb-6 text-sm font-medium">
          <ArrowLeft className="w-4 h-4" /> Back to Products
        </Link>

        {/* Farmer header */}
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden mb-6 shadow-sm">
          {/* Cover */}
          <div className="h-32 bg-green-gradient relative">
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-4 left-8 text-6xl">🌾</div>
              <div className="absolute top-4 right-12 text-5xl">🌿</div>
              <div className="absolute bottom-2 right-40 text-4xl">🥬</div>
            </div>
          </div>

          <div className="px-6 pb-6">
            <div className="flex flex-wrap items-end gap-4 -mt-10 mb-4">
              <div className="w-20 h-20 rounded-2xl bg-white border-4 border-white shadow-lg flex items-center justify-center text-4xl font-bold text-green-700 bg-green-50">
                {farmer.name.charAt(0)}
              </div>
              <div className="mb-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-2xl font-bold text-gray-900">{farmer.name}</h1>
                  {profile.landVerified === "verified" && (
                    <span className="flex items-center gap-1 px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-bold border border-green-200">
                      <CheckCircle className="w-3.5 h-3.5" /> Verified Farmer
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-4 mt-1 text-sm text-gray-500">
                  <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{farmer.location}</span>
                  <span className="flex items-center gap-1"><Phone className="w-4 h-4" />{farmer.phone}</span>
                  <span className="flex items-center gap-1"><Wheat className="w-4 h-4" />{profile.landSize} acres of farmland</span>
                </div>
              </div>
              <div className="ml-auto flex gap-3">
                <Link href="/chat"
                  className="flex items-center gap-2 px-4 py-2.5 border border-green-200 text-green-700 rounded-xl text-sm font-medium hover:bg-green-50 transition-colors">
                  <MessageCircle className="w-4 h-4" /> Message
                </Link>
              </div>
            </div>

            {/* Bio */}
            {profile.bio && (
              <p className="text-gray-600 text-sm leading-relaxed mb-4 max-w-2xl">{profile.bio}</p>
            )}

            {/* Crops grown */}
            <div className="flex flex-wrap gap-2 mb-4">
              {profile.crops.map((crop) => (
                <span key={crop} className="px-3 py-1 bg-green-50 text-green-800 rounded-full text-xs font-medium border border-green-100 capitalize">{crop}</span>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: "Products", value: products.length, emoji: "📦" },
                { label: "Grade A Items", value: gradeACount, emoji: "⭐" },
                { label: "Avg Price", value: `₹${avgPrice}/unit`, emoji: "💰" },
                { label: "Verified", value: profile.landVerified === "verified" ? "Yes" : "Pending", emoji: "🛡️" },
              ].map((s) => (
                <div key={s.label} className="bg-gray-50 rounded-xl p-3 text-center">
                  <div className="text-2xl mb-1">{s.emoji}</div>
                  <p className="font-bold text-gray-900 text-lg">{s.value}</p>
                  <p className="text-gray-500 text-xs">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Land verification badge */}
        {profile.landVerified === "verified" && (
          <div className="bg-green-50 border border-green-200 rounded-2xl p-4 mb-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center flex-shrink-0">
              <Shield className="w-6 h-6 text-green-700" />
            </div>
            <div>
              <p className="font-bold text-green-900">Land Document Verified by AI</p>
              <p className="text-green-700 text-sm">This farmer&apos;s land ownership has been verified through our AI document verification system. Safe to transact.</p>
            </div>
            <CheckCircle className="w-6 h-6 text-green-600 ml-auto flex-shrink-0" />
          </div>
        )}

        {/* Products by category */}
        <h2 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-2">
          <ShoppingCart className="w-5 h-5 text-green-700" /> Products Available
        </h2>

        {products.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
            <p className="text-gray-400 text-lg mb-2">No products listed yet</p>
            <p className="text-gray-400 text-sm">This farmer hasn&apos;t added products yet. Check back later!</p>
          </div>
        ) : (
          Object.entries(byCategory).map(([category, catProducts]) => (
            <div key={category} className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">{CATEGORY_EMOJI[category]}</span>
                <h3 className="text-lg font-bold text-gray-800 capitalize">{category}</h3>
                <span className="text-sm text-gray-400">({catProducts.length} items)</span>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {catProducts.map((product, i) => (
                  <motion.div key={product.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
                    <Link href={`/buyer/products/${product.id}`}
                      className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all group block">
                      {/* Product image (emoji-based, vivid) */}
                      <div className={`bg-gradient-to-br ${CATEGORY_BG[category] || "from-gray-100 to-gray-50"} h-40 flex items-center justify-center relative overflow-hidden`}>
                        <span className="text-8xl group-hover:scale-110 transition-transform duration-300 drop-shadow-lg">
                          {CATEGORY_EMOJI[category]}
                        </span>
                        {product.grade && (
                          <div className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-bold shadow-sm ${
                            product.grade === "A" ? "grade-a" : product.grade === "B" ? "grade-b" : "grade-c"
                          }`}>
                            <Star className="w-3 h-3 inline mr-0.5" />Grade {product.grade}
                          </div>
                        )}
                        {product.inStock ? (
                          <div className="absolute bottom-3 left-3 bg-green-500 text-white text-xs px-2 py-0.5 rounded-full font-medium">In Stock</div>
                        ) : (
                          <div className="absolute bottom-3 left-3 bg-gray-400 text-white text-xs px-2 py-0.5 rounded-full font-medium">Out of Stock</div>
                        )}
                      </div>
                      <div className="p-4">
                        <h4 className="font-bold text-gray-900 mb-1 group-hover:text-green-700 transition-colors">{product.name}</h4>
                        <p className="text-xs text-gray-500 line-clamp-2 mb-3">{product.description}</p>
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="text-xl font-extrabold text-green-700">₹{product.price}</span>
                            <span className="text-gray-400 text-sm">/{product.unit}</span>
                          </div>
                          <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                            {product.quantity} {product.unit} avail.
                          </span>
                        </div>
                        <button className="w-full mt-3 py-2 bg-green-gradient text-white rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity">
                          View &amp; Buy
                        </button>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
