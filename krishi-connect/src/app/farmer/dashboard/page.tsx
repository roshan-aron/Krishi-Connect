"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { useLang } from "@/lib/lang-context";
import { t } from "@/lib/i18n";
import { DEMO_PRODUCTS, DEMO_ORDERS, DEMO_FARMER_PROFILES } from "@/lib/db";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { Package, ShoppingCart, TrendingUp, Plus, CheckCircle, Clock, AlertCircle, ArrowRight, Zap, Sprout } from "lucide-react";

const CATEGORY_EMOJI: Record<string, string> = {
  vegetables: "🥬", fruits: "🍎", grains: "🌾", pulses: "🫘", others: "🌿",
};

export default function FarmerDashboard() {
  const { user, isLoading } = useAuth();
  const { lang } = useLang();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);
  useEffect(() => {
    if (!isLoading && (!user || user.role !== "farmer")) router.push("/login?role=farmer");
  }, [user, isLoading, router]);

  if (!mounted || isLoading || !user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-green-200 border-t-green-500 rounded-full animate-spin" />
      </div>
    );
  }

  const myProducts = DEMO_PRODUCTS.filter((p) => p.farmerId === user.id || p.farmerId === "farmer_1");
  const myOrders = DEMO_ORDERS.filter((o) => o.sellerId === user.id || o.sellerId === "farmer_1");
  const profile = DEMO_FARMER_PROFILES.find((p) => p.userId === user.id || p.userId === "farmer_1");
  const revenue = myOrders.reduce((sum, o) => sum + o.total, 0);

  const stats = [
    { label: t(lang, "products"), value: myProducts.length, icon: Package, bg: "bg-green-100", color: "text-green-700", light: "bg-green-50" },
    { label: t(lang, "orders"), value: myOrders.length, icon: ShoppingCart, bg: "bg-blue-100", color: "text-blue-700", light: "bg-blue-50" },
    { label: "Revenue", value: `₹${revenue.toLocaleString("en-IN")}`, icon: TrendingUp, bg: "bg-purple-100", color: "text-purple-700", light: "bg-purple-50" },
    {
      label: t(lang, "landVerification"),
      value: profile?.landVerified === "verified" ? "Verified ✓" : "Pending",
      icon: CheckCircle,
      bg: profile?.landVerified === "verified" ? "bg-green-100" : "bg-amber-100",
      color: profile?.landVerified === "verified" ? "text-green-700" : "text-amber-600",
      light: profile?.landVerified === "verified" ? "bg-green-50" : "bg-amber-50",
    },
  ];

  const statusColor = (s: string) =>
    s === "delivered" ? "bg-green-100 text-green-800" :
    s === "dispatched" ? "bg-blue-100 text-blue-800" :
    s === "cancelled" ? "bg-red-100 text-red-800" : "bg-yellow-100 text-yellow-800";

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
              <p className="text-gray-500 text-sm mt-0.5">
                {user.location} &bull; {new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}
              </p>
            </div>
          </div>
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
            <Link href="/farmer/products/add" className="flex items-center gap-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-5 py-2.5 rounded-xl font-bold hover:from-green-500 hover:to-emerald-500 transition-all shadow-lg shadow-green-200">
              <Plus className="w-5 h-5" /> {t(lang, "addProduct")}
            </Link>
          </motion.div>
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
              <p className="text-2xl font-black text-gray-900 mb-1">{stat.value}</p>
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
          {/* Products */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35 }}
            className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-black text-gray-900">My Listed {t(lang, "products")}</h2>
              <Link href="/farmer/products/add" className="flex items-center gap-1 text-sm text-green-700 font-bold hover:text-green-600">
                + Add New <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="space-y-3">
              {myProducts.length === 0 ? (
                <div className="text-center py-12">
                  <Package className="w-12 h-12 text-gray-200 mx-auto mb-3" />
                  <p className="text-gray-400 text-sm">{t(lang, "noProducts")}</p>
                  <Link href="/farmer/products/add" className="text-green-700 text-sm font-bold mt-2 inline-block hover:text-green-600">
                    + {t(lang, "addProduct")}
                  </Link>
                </div>
              ) : (
                myProducts.map((product, i) => (
                  <motion.div key={product.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + i * 0.06 }}
                    whileHover={{ x: 3, backgroundColor: "#f0fdf4" }}
                    className="flex items-center gap-4 p-3.5 rounded-xl bg-gray-50 hover:bg-green-50 transition-all">
                    <div className="w-12 h-12 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-2xl shadow-sm flex-shrink-0">
                      {CATEGORY_EMOJI[product.category]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-gray-900 truncate">{product.name}</p>
                      <p className="text-sm text-gray-500">{product.quantity} {product.unit} &bull; ₹{product.price}/{product.unit}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {product.grade ? (
                        <span className={`px-2.5 py-1 rounded-full text-xs font-black ${
                          product.grade === "A" ? "grade-a" : product.grade === "B" ? "grade-b" : "grade-c"
                        }`}>Grade {product.grade}</span>
                      ) : (
                        <Link href="/farmer/grading" className="text-xs text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200 hover:bg-amber-100 font-bold transition-colors">
                          Grade Now
                        </Link>
                      )}
                      <span className={`text-xs px-2 py-1 rounded-full font-semibold ${product.inStock ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                        {product.inStock ? t(lang, "inStock") : t(lang, "outOfStock")}
                      </span>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </motion.div>

          {/* Right column */}
          <div className="space-y-5">
            {/* Quick Actions */}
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

            {/* Recent Orders */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h2 className="text-lg font-black text-gray-900 mb-4">Recent {t(lang, "orders")}</h2>
              <div className="space-y-3">
                {myOrders.slice(0, 4).map((order, i) => (
                  <motion.div key={order.id} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 + i * 0.05 }}
                    className="flex items-center gap-3">
                    {order.status === "delivered" ? <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" /> :
                     order.status === "dispatched" ? <Clock className="w-4 h-4 text-blue-600 flex-shrink-0" /> :
                     <AlertCircle className="w-4 h-4 text-yellow-600 flex-shrink-0" />}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-gray-900 truncate">{order.productName}</p>
                      <p className="text-xs text-gray-500">₹{order.total.toLocaleString("en-IN")} &bull; {order.buyerName}</p>
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-bold capitalize ${statusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </motion.div>
                ))}
                {myOrders.length === 0 && <p className="text-sm text-gray-400 text-center py-4">No orders yet</p>}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
