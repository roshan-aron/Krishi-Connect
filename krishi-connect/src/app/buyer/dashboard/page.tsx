"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import Navbar from "@/components/Navbar";
import { DEMO_PRODUCTS, DEMO_ORDERS } from "@/lib/db";
import { Search, ShoppingCart, TrendingUp, Package, Star } from "lucide-react";
import { motion } from "framer-motion";

const CATEGORIES = [
  { key: "all", emoji: "🛒", label: "All Products" },
  { key: "vegetables", emoji: "🥬", label: "Vegetables" },
  { key: "fruits", emoji: "🍎", label: "Fruits" },
  { key: "grains", emoji: "🌾", label: "Grains" },
  { key: "pulses", emoji: "🫘", label: "Pulses" },
  { key: "others", emoji: "🌿", label: "Others" },
];

export default function BuyerDashboard() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);
  useEffect(() => {
    if (!isLoading && (!user || user.role !== "buyer")) router.push("/login?role=buyer");
  }, [user, isLoading, router]);

  if (!mounted || isLoading || !user) return <div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-4 border-green-400 border-t-transparent rounded-full animate-spin"></div></div>;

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

      {/* Hero search */}
      <div className="bg-green-gradient py-10 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
            Hello, {user.name}! 👋
          </h1>
          <p className="text-green-100 mb-6">Find fresh produce directly from farmers</p>
          <form onSubmit={handleSearch} className="flex gap-3 max-w-xl mx-auto">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input value={search} onChange={(e) => setSearch(e.target.value)}
                placeholder="Search tomatoes, wheat, rice..."
                className="w-full pl-12 pr-4 py-3.5 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-white/50 text-sm shadow-lg" />
            </div>
            <button type="submit" className="bg-yellow-400 text-green-900 px-6 py-3.5 rounded-xl font-bold hover:bg-yellow-300 transition-colors shadow-lg">
              Search
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: "Total Orders", value: myOrders.length, icon: ShoppingCart, color: "text-blue-700", bg: "bg-blue-100" },
            { label: "Total Spent", value: `₹${totalSpent.toLocaleString("en-IN")}`, icon: TrendingUp, color: "text-green-700", bg: "bg-green-100" },
            { label: "Products Available", value: `${DEMO_PRODUCTS.length}+`, icon: Package, color: "text-purple-700", bg: "bg-purple-100" },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-2xl border border-gray-100 p-5">
              <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center mb-3`}>
                <s.icon className={`w-5 h-5 ${s.color}`} />
              </div>
              <p className="text-2xl font-bold text-gray-900">{s.value}</p>
              <p className="text-gray-500 text-sm">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Categories */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Browse Categories</h2>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {CATEGORIES.map((cat) => (
              <Link key={cat.key} href={`/buyer/products${cat.key !== "all" ? `?category=${cat.key}` : ""}`}
                className="flex-shrink-0 flex flex-col items-center gap-2 bg-white border border-gray-100 rounded-2xl p-4 w-24 hover:shadow-md hover:border-green-200 transition-all group">
                <span className="text-3xl group-hover:scale-110 transition-transform">{cat.emoji}</span>
                <span className="text-xs font-semibold text-gray-700 text-center">{cat.label}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Featured Grade A products */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-500" />
              <h2 className="text-xl font-bold text-gray-900">Grade A — Top Quality</h2>
            </div>
            <Link href="/buyer/products?grade=A" className="text-green-700 text-sm font-medium hover:underline">View all →</Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {featuredProducts.map((product, i) => (
              <motion.div key={product.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                <Link href={`/buyer/products/${product.id}`} className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all group block">
                  <div className="bg-green-50 h-28 flex items-center justify-center text-5xl">
                    {product.category === "vegetables" ? "🥬" : product.category === "fruits" ? "🍎" : product.category === "grains" ? "🌾" : "🫘"}
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="font-semibold text-gray-900 line-clamp-1">{product.name}</h3>
                      <span className="grade-a px-2 py-0.5 rounded-full text-xs font-bold flex-shrink-0">Grade A</span>
                    </div>
                    <p className="text-sm text-gray-500 mb-2">{product.farmerLocation}</p>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-lg font-bold text-green-700">₹{product.price}</span>
                        <span className="text-gray-400 text-sm">/{product.unit}</span>
                      </div>
                      <span className="text-xs text-green-600 font-medium bg-green-50 px-2 py-1 rounded-full">
                        {product.quantity} {product.unit} left
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Recent orders */}
        {myOrders.length > 0 && (
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-900">Recent Orders</h2>
              <Link href="/buyer/orders" className="text-green-700 text-sm font-medium hover:underline">View all →</Link>
            </div>
            <div className="space-y-3">
              {myOrders.map((order) => (
                <div key={order.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50">
                  <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center text-xl flex-shrink-0">🌾</div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 truncate">{order.productName}</p>
                    <p className="text-sm text-gray-500">from {order.sellerName}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">₹{order.total.toLocaleString("en-IN")}</p>
                    <span className={`text-xs px-2 py-0.5 rounded-full capitalize font-medium ${
                      order.status === "delivered" ? "bg-green-100 text-green-800" :
                      order.status === "dispatched" ? "bg-blue-100 text-blue-800" :
                      "bg-yellow-100 text-yellow-800"}`}>
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
