"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { useLang } from "@/lib/lang-context";
import { t } from "@/lib/i18n";
import Navbar from "@/components/Navbar";
import { DEMO_PRODUCTS, DEMO_ORDERS } from "@/lib/db";
import { Search, ShoppingCart, TrendingUp, Package, Star, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const CATEGORIES = [
  { key: "all", emoji: "🛒", labelKey: "products" },
  { key: "vegetables", emoji: "🥬", labelKey: "vegetables" },
  { key: "fruits", emoji: "🍎", labelKey: "fruits" },
  { key: "grains", emoji: "🌾", labelKey: "grains" },
  { key: "pulses", emoji: "🫘", labelKey: "pulses" },
  { key: "others", emoji: "🌿", labelKey: "others" },
];

export default function BuyerDashboard() {
  const { user, isLoading } = useAuth();
  const { lang } = useLang();
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);
  useEffect(() => {
    if (!isLoading && (!user || user.role !== "buyer")) router.push("/login?role=buyer");
  }, [user, isLoading, router]);

  if (!mounted || isLoading || !user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-green-200 border-t-green-500 rounded-full animate-spin" />
      </div>
    );
  }

  const myOrders = DEMO_ORDERS.filter((o) => o.buyerId === user.id || o.buyerId === "buyer_1");
  const totalSpent = myOrders.reduce((s, o) => s + o.total, 0);
  const featuredProducts = DEMO_PRODUCTS.filter((p) => p.grade === "A").slice(0, 6);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/buyer/products?search=${encodeURIComponent(search)}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Search */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 py-12 px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-yellow-300 rounded-full blur-3xl" />
        </div>
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h1 className="text-3xl sm:text-4xl font-black text-white mb-2">
              {t(lang, "welcome")}, {user.name}! 👋
            </h1>
            <p className="text-green-100 mb-7 text-lg">Find fresh produce directly from verified Indian farmers</p>
            <form onSubmit={handleSearch} className="flex gap-3 max-w-xl mx-auto">
              <div className="flex-1 relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-green-500 transition-colors" />
                <input value={search} onChange={(e) => setSearch(e.target.value)}
                  placeholder={`${t(lang, "search")} tomatoes, wheat, rice...`}
                  className="w-full pl-12 pr-4 py-4 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-white/50 text-sm shadow-lg bg-white" />
              </div>
              <motion.button type="submit" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                className="bg-yellow-400 text-green-900 px-6 py-4 rounded-xl font-black hover:bg-yellow-300 transition-colors shadow-lg">
                {t(lang, "search")}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: t(lang, "orders"), value: myOrders.length, icon: ShoppingCart, bg: "bg-blue-100", color: "text-blue-700" },
            { label: "Total Spent", value: `₹${totalSpent.toLocaleString("en-IN")}`, icon: TrendingUp, bg: "bg-green-100", color: "text-green-700" },
            { label: "Available", value: `${DEMO_PRODUCTS.length}+`, icon: Package, bg: "bg-purple-100", color: "text-purple-700" },
          ].map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              whileHover={{ y: -3 }}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 transition-all">
              <div className={`w-11 h-11 rounded-xl ${s.bg} flex items-center justify-center mb-3`}>
                <s.icon className={`w-5 h-5 ${s.color}`} />
              </div>
              <p className="text-2xl font-black text-gray-900 mb-1">{s.value}</p>
              <p className="text-gray-500 text-sm">{s.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Categories */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-black text-gray-900">{t(lang, "category")}</h2>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 hide-scrollbar">
            {CATEGORIES.map((cat, i) => (
              <motion.div key={cat.key} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}>
                <Link href={`/buyer/products${cat.key !== "all" ? `?category=${cat.key}` : ""}`}
                  className="flex-shrink-0 flex flex-col items-center gap-2 bg-white border border-gray-100 rounded-2xl p-4 w-24 hover:shadow-md hover:border-green-200 hover:-translate-y-1 transition-all group shadow-sm">
                  <span className="text-3xl group-hover:scale-110 transition-transform">{cat.emoji}</span>
                  <span className="text-xs font-bold text-gray-700 text-center group-hover:text-green-700">{t(lang, cat.labelKey)}</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Grade A Products */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-500" />
              <h2 className="text-xl font-black text-gray-900">{t(lang, "grade")} A — Top Quality</h2>
            </div>
            <Link href="/buyer/products?grade=A" className="flex items-center gap-1 text-green-700 text-sm font-bold hover:text-green-600">
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {featuredProducts.map((product, i) => (
              <motion.div key={product.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }} whileHover={{ y: -5 }}>
                <Link href={`/buyer/products/${product.id}`} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-lg hover:border-green-200 transition-all group block">
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 h-28 flex items-center justify-center text-5xl group-hover:scale-105 transition-transform">
                    {product.category === "vegetables" ? "🥬" : product.category === "fruits" ? "🍎" : product.category === "grains" ? "🌾" : "🫘"}
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="font-bold text-gray-900 line-clamp-1 group-hover:text-green-700 transition-colors">{product.name}</h3>
                      <span className="grade-a px-2 py-0.5 rounded-full text-xs font-black flex-shrink-0">{t(lang, "grade")} A</span>
                    </div>
                    <p className="text-sm text-gray-500 mb-2">{product.farmerLocation}</p>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-lg font-black text-green-700">₹{product.price}</span>
                        <span className="text-gray-400 text-sm">/{product.unit}</span>
                      </div>
                      <span className="text-xs text-green-600 font-bold bg-green-50 px-2 py-1 rounded-full border border-green-100">
                        {product.quantity} {product.unit} left
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Recent Orders */}
        {myOrders.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-black text-gray-900">Recent {t(lang, "orders")}</h2>
              <Link href="/buyer/orders" className="flex items-center gap-1 text-green-700 text-sm font-bold hover:text-green-600">
                View all <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="space-y-3">
              {myOrders.map((order, i) => (
                <motion.div key={order.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.55 + i * 0.06 }}
                  whileHover={{ x: 3 }}
                  className="flex items-center gap-4 p-3.5 rounded-xl hover:bg-gray-50 transition-all">
                  <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center text-xl flex-shrink-0">🌾</div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-gray-900 truncate">{order.productName}</p>
                    <p className="text-sm text-gray-500">from {order.sellerName}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-black text-gray-900 mb-0.5">₹{order.total.toLocaleString("en-IN")}</p>
                    <span className={`text-xs px-2 py-0.5 rounded-full capitalize font-bold ${
                      order.status === "delivered" ? "bg-green-100 text-green-800" :
                      order.status === "dispatched" ? "bg-blue-100 text-blue-800" : "bg-yellow-100 text-yellow-800"
                    }`}>{order.status}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
