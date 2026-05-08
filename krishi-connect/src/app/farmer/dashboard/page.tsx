"use client";
import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { useLang } from "@/lib/lang-context";
import { t } from "@/lib/i18n";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { Package, ShoppingCart, TrendingUp, Plus, ArrowRight, Zap, Sprout, RefreshCw, MapPin } from "lucide-react";
import Image from "next/image";

interface Product {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  price: number;
  images: string[];
  grade: "A" | "B" | "C" | null;
  inStock: boolean;
}

const CATEGORY_EMOJI: Record<string, string> = {
  vegetables: "🥬", fruits: "🍎", grains: "🌾", pulses: "🫘", others: "🌿",
};

export default function FarmerDashboard() {
  const { user, token, isLoading } = useAuth();
  const { lang } = useLang();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { setMounted(true); }, []);
  useEffect(() => {
    if (!isLoading && (!user || user.role !== "farmer")) router.push("/login?role=farmer");
  }, [user, isLoading, router]);

  const fetchProducts = useCallback(async () => {
    if (!token || !user) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/products?farmerId=${user.id}`);
      const data = await res.json();
      setProducts(data.products || []);
    } catch { /* ignore */ } finally {
      setLoading(false);
    }
  }, [token, user]);

  useEffect(() => {
    if (user && token) fetchProducts();
  }, [user, token, fetchProducts]);

  if (!mounted || isLoading || !user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-green-200 border-t-green-500 rounded-full animate-spin" />
      </div>
    );
  }

  const stats = [
    { label: t(lang, "products"), value: products.length, icon: Package, bg: "bg-green-100", color: "text-green-700" },
    { label: "Revenue Est.", value: `₹${(products.reduce((s, p) => s + p.price * p.quantity, 0) / 1000).toFixed(1)}K`, icon: TrendingUp, bg: "bg-purple-100", color: "text-purple-700" },
    { label: "In Stock", value: products.filter((p) => p.inStock).length, icon: ShoppingCart, bg: "bg-blue-100", color: "text-blue-700" },
    { label: "Grade A", value: products.filter((p) => p.grade === "A").length, icon: Zap, bg: "bg-amber-100", color: "text-amber-700" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-md shadow-green-200">
              <Sprout className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-gray-900">
                {t(lang, "welcome")}, <span className="text-green-700">{user.name}</span>!
              </h1>
              <p className="text-gray-500 text-sm mt-0.5 flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {user.location || "India"} • {new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={fetchProducts} disabled={loading} className="p-2 border border-gray-200 rounded-xl hover:bg-gray-50 text-gray-500 transition-colors">
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            </button>
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link href="/farmer/products/add" className="flex items-center gap-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-5 py-2.5 rounded-xl font-bold hover:from-green-500 hover:to-emerald-500 transition-all shadow-lg shadow-green-200">
                <Plus className="w-5 h-5" /> {t(lang, "addProduct")}
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
              whileHover={{ y: -3, boxShadow: "0 8px 24px -4px rgba(0,0,0,0.1)" }}
              className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm transition-all">
              <div className={`w-11 h-11 rounded-xl ${stat.bg} flex items-center justify-center mb-4`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <p className="text-2xl font-black text-gray-900 mb-1">{loading ? "—" : stat.value}</p>
              <p className="text-gray-500 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Quick Access Banner */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-5 mb-8 flex items-center justify-between gap-4 shadow-lg shadow-green-200">
          <div className="flex items-center gap-3">
            <Zap className="w-8 h-8 text-yellow-300" />
            <div>
              <p className="text-white font-black text-lg">{t(lang, "cropGrading")}</p>
              <p className="text-green-100 text-sm">Upload crop photo → Get Grade A/B/C instantly</p>
            </div>
          </div>
          <Link href="/farmer/grading" className="flex items-center gap-2 bg-white text-green-800 px-5 py-2.5 rounded-xl font-bold hover:bg-green-50 transition-all flex-shrink-0 shadow-md">
            Grade Now <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Products List */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35 }}
            className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-black text-gray-900">My Listed {t(lang, "products")}</h2>
              <Link href="/farmer/products/add" className="flex items-center gap-1 text-sm text-green-700 font-bold hover:text-green-600">
                + Add New <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {loading ? (
              <div className="space-y-3">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="flex items-center gap-4 p-3.5 rounded-xl">
                    <div className="w-12 h-12 skeleton rounded-xl flex-shrink-0" />
                    <div className="flex-1 space-y-2">
                      <div className="h-4 skeleton rounded w-3/4" />
                      <div className="h-3 skeleton rounded w-1/2" />
                    </div>
                  </div>
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-12">
                <Package className="w-12 h-12 text-gray-200 mx-auto mb-3" />
                <p className="text-gray-400 text-sm">{t(lang, "noProducts")}</p>
                <Link href="/farmer/products/add" className="text-green-700 text-sm font-bold mt-2 inline-block hover:text-green-600">
                  + {t(lang, "addProduct")}
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {products.map((product, i) => {
                  const hasImg = product.images?.[0];
                  return (
                    <motion.div key={product.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + i * 0.05 }}
                      whileHover={{ x: 3, backgroundColor: "#f0fdf4" }}
                      className="flex items-center gap-4 p-3.5 rounded-xl bg-gray-50 hover:bg-green-50 transition-all">
                      <div className="w-12 h-12 rounded-xl overflow-hidden border border-gray-100 bg-white flex items-center justify-center text-2xl shadow-sm flex-shrink-0">
                        {hasImg ? (
                          <Image src={product.images[0]} alt={product.name} width={48} height={48} className="object-cover w-full h-full" />
                        ) : (
                          CATEGORY_EMOJI[product.category]
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-gray-900 truncate">{product.name}</p>
                        <p className="text-sm text-gray-500">{product.quantity} {product.unit} • ₹{product.price}/{product.unit}</p>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        {product.grade ? (
                          <span className={`px-2.5 py-1 rounded-full text-xs font-black ${product.grade === "A" ? "grade-a" : product.grade === "B" ? "grade-b" : "grade-c"}`}>
                            Grade {product.grade}
                          </span>
                        ) : (
                          <Link href="/farmer/grading" className="text-xs text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200 hover:bg-amber-100 font-bold transition-colors">
                            Grade Now
                          </Link>
                        )}
                        <span className={`text-xs px-2 py-1 rounded-full font-semibold ${product.inStock ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                          {product.inStock ? "In Stock" : "Out of Stock"}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </motion.div>

          {/* Quick Actions */}
          <div className="space-y-5">
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h2 className="text-lg font-black text-gray-900 mb-4">Quick Actions</h2>
              <div className="space-y-1.5">
                {[
                  { label: t(lang, "addProduct"), href: "/farmer/products/add", emoji: "➕", color: "hover:bg-green-50 hover:text-green-800" },
                  { label: t(lang, "cropGrading"), href: "/farmer/grading", emoji: "⚡", color: "hover:bg-yellow-50 hover:text-yellow-800" },
                  { label: t(lang, "profile"), href: "/farmer/profile", emoji: "⚙️", color: "hover:bg-purple-50 hover:text-purple-800" },
                  { label: t(lang, "marketPrices"), href: "/market-prices", emoji: "📈", color: "hover:bg-blue-50 hover:text-blue-800" },
                  { label: t(lang, "government"), href: "/schemes", emoji: "🏛️", color: "hover:bg-amber-50 hover:text-amber-800" },
                  { label: t(lang, "chat"), href: "/chat", emoji: "💬", color: "hover:bg-teal-50 hover:text-teal-800" },
                ].map((action, i) => (
                  <motion.div key={action.label} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.45 + i * 0.05 }}>
                    <Link href={action.href} className={`flex items-center gap-3 p-3 rounded-xl text-sm font-semibold text-gray-600 transition-all group ${action.color}`}>
                      <span className="text-xl group-hover:scale-110 transition-transform">{action.emoji}</span>
                      <span>{action.label}</span>
                      <ArrowRight className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Live Activity */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h2 className="text-lg font-black text-gray-900 mb-4">Your Account</h2>
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between py-2 border-b border-gray-50">
                  <span className="text-gray-500">Phone</span>
                  <span className="font-semibold text-gray-900">{user.phone}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-50">
                  <span className="text-gray-500">Location</span>
                  <span className="font-semibold text-gray-900 text-right">{user.location || "Not set"}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-50">
                  <span className="text-gray-500">Role</span>
                  <span className="font-semibold text-green-700 capitalize">✓ {user.role}</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-gray-500">Joined</span>
                  <span className="font-semibold text-gray-900">{new Date(user.createdAt).toLocaleDateString("en-IN", { month: "short", year: "numeric" })}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
