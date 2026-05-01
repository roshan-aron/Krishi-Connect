"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { DEMO_PRODUCTS, DEMO_ORDERS, DEMO_FARMER_PROFILES } from "@/lib/db";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { Package, ShoppingCart, TrendingUp, Plus, CheckCircle, Clock, AlertCircle } from "lucide-react";

const CATEGORY_EMOJI: Record<string, string> = {
  vegetables: "🥬", fruits: "🍎", grains: "🌾", pulses: "🫘", others: "🌿",
};

export default function FarmerDashboard() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);
  useEffect(() => {
    if (!isLoading && (!user || user.role !== "farmer")) router.push("/login?role=farmer");
  }, [user, isLoading, router]);

  if (!mounted || isLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-green-400 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const myProducts = DEMO_PRODUCTS.filter((p) => p.farmerId === user.id || p.farmerId === "farmer_1");
  const myOrders = DEMO_ORDERS.filter((o) => o.sellerId === user.id || o.sellerId === "farmer_1");
  const profile = DEMO_FARMER_PROFILES.find((p) => p.userId === user.id || p.userId === "farmer_1");
  const revenue = myOrders.reduce((sum, o) => sum + o.total, 0);

  const stats = [
    { label: "Products Listed", value: myProducts.length, icon: Package, color: "text-green-700", bg: "bg-green-100" },
    { label: "Total Orders", value: myOrders.length, icon: ShoppingCart, color: "text-blue-700", bg: "bg-blue-100" },
    { label: "Revenue Earned", value: `₹${revenue.toLocaleString("en-IN")}`, icon: TrendingUp, color: "text-purple-700", bg: "bg-purple-100" },
    {
      label: "Land Verified",
      value: profile?.landVerified === "verified" ? "Yes ✓" : "Pending",
      icon: CheckCircle,
      color: profile?.landVerified === "verified" ? "text-green-700" : "text-amber-600",
      bg: profile?.landVerified === "verified" ? "bg-green-100" : "bg-amber-100",
    },
  ];

  const statusColor = (status: string) => {
    if (status === "delivered") return "bg-green-100 text-green-800";
    if (status === "dispatched") return "bg-blue-100 text-blue-800";
    if (status === "cancelled") return "bg-red-100 text-red-800";
    return "bg-yellow-100 text-yellow-800";
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Welcome, {user.name}!</h1>
            <p className="text-gray-500 mt-1">
              {user.location} &bull;{" "}
              {new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}
            </p>
          </div>
          <Link href="/farmer/products/add"
            className="flex items-center gap-2 bg-green-gradient text-white px-5 py-2.5 rounded-xl font-semibold hover:opacity-90 transition-all shadow-lg shadow-green-200">
            <Plus className="w-5 h-5" /> Add Product
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, i) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
              <div className="bg-white rounded-2xl p-5 border border-gray-100 hover:shadow-md transition-all">
                <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-3`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-gray-500 text-sm mt-0.5">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* My products (view only — farmers don't buy) */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold text-gray-900">My Listed Products</h2>
              <Link href="/farmer/products/add" className="text-sm text-green-700 font-medium hover:underline">
                + Add New
              </Link>
            </div>
            <div className="space-y-3">
              {myProducts.length === 0 ? (
                <div className="text-center py-10">
                  <Package className="w-12 h-12 text-gray-200 mx-auto mb-3" />
                  <p className="text-gray-500 text-sm">No products yet.</p>
                  <Link href="/farmer/products/add" className="text-green-700 text-sm font-medium hover:underline mt-2 inline-block">+ Add First Product</Link>
                </div>
              ) : (
                myProducts.map((product) => (
                  <div key={product.id} className="flex items-center gap-4 p-3 rounded-xl bg-gray-50 hover:bg-green-50 transition-colors">
                    <div className="w-12 h-12 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-2xl flex-shrink-0 shadow-sm">
                      {CATEGORY_EMOJI[product.category]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900 truncate">{product.name}</p>
                      <p className="text-sm text-gray-500">{product.quantity} {product.unit} &bull; ₹{product.price}/{product.unit}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {product.grade ? (
                        <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                          product.grade === "A" ? "grade-a" : product.grade === "B" ? "grade-b" : "grade-c"
                        }`}>
                          Grade {product.grade}
                        </span>
                      ) : (
                        <Link href="/farmer/profile"
                          className="text-xs text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200 hover:bg-amber-100 transition-colors font-medium">
                          Grade Now
                        </Link>
                      )}
                      <span className={`text-xs px-2 py-0.5 rounded-full ${product.inStock ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                        {product.inStock ? "In Stock" : "Out"}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-6">
            {/* Quick actions */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h2>
              <div className="space-y-2">
                {[
                  { label: "Add New Product", href: "/farmer/products/add", emoji: "➕" },
                  { label: "Profile & AI Tools", href: "/farmer/profile", emoji: "⚙️" },
                  { label: "View Market Prices", href: "/market-prices", emoji: "📈" },
                  { label: "Find Govt Schemes", href: "/schemes", emoji: "🏛️" },
                  { label: "Messages", href: "/chat", emoji: "💬" },
                ].map((action) => (
                  <Link key={action.label} href={action.href}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-green-50 transition-colors group">
                    <span className="text-xl">{action.emoji}</span>
                    <span className="text-sm font-medium text-gray-700 group-hover:text-green-800">{action.label}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Recent orders */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Recent Orders</h2>
              <div className="space-y-3">
                {myOrders.slice(0, 4).map((order) => (
                  <div key={order.id} className="flex items-center gap-3">
                    {order.status === "delivered" ? (
                      <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                    ) : order.status === "dispatched" ? (
                      <Clock className="w-4 h-4 text-blue-600 flex-shrink-0" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-yellow-600 flex-shrink-0" />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{order.productName}</p>
                      <p className="text-xs text-gray-500">₹{order.total.toLocaleString("en-IN")} &bull; {order.buyerName}</p>
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize flex-shrink-0 ${statusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </div>
                ))}
                {myOrders.length === 0 && <p className="text-sm text-gray-400 text-center py-4">No orders yet</p>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
