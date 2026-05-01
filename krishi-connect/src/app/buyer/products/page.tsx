"use client";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { DEMO_PRODUCTS, Product } from "@/lib/db";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { motion } from "framer-motion";

const CATEGORY_EMOJI: Record<string, string> = { vegetables: "🥬", fruits: "🍎", grains: "🌾", pulses: "🫘", others: "🌿" };

function ProductsContent() {
  const searchParams = useSearchParams();
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "all");
  const [grade, setGrade] = useState(searchParams.get("grade") || "all");
  const [maxPrice, setMaxPrice] = useState(1000);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!isLoading && !user) router.push("/login");
  }, [user, isLoading, router]);

  useEffect(() => {
    let filtered = [...DEMO_PRODUCTS];
    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter((p) => p.name.toLowerCase().includes(q) || p.description?.toLowerCase().includes(q) || p.farmerLocation.toLowerCase().includes(q));
    }
    if (category !== "all") filtered = filtered.filter((p) => p.category === category);
    if (grade !== "all") filtered = filtered.filter((p) => p.grade === grade);
    filtered = filtered.filter((p) => p.price <= maxPrice);
    setProducts(filtered);
  }, [search, category, grade, maxPrice]);

  const clearFilters = () => { setSearch(""); setCategory("all"); setGrade("all"); setMaxPrice(1000); };

  const FilterSidebar = () => (
    <div className="space-y-6">
      <div>
        <h4 className="font-semibold text-gray-900 mb-3">Category</h4>
        <div className="space-y-2">
          {[{ key: "all", label: "All Categories", emoji: "🛒" }, ...Object.entries(CATEGORY_EMOJI).map(([k, e]) => ({ key: k, label: k.charAt(0).toUpperCase() + k.slice(1), emoji: e }))].map((c) => (
            <button key={c.key} onClick={() => setCategory(c.key)}
              className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm transition-all ${category === c.key ? "bg-green-100 text-green-800 font-semibold" : "text-gray-600 hover:bg-gray-50"}`}>
              <span>{c.emoji}</span> {c.label}
            </button>
          ))}
        </div>
      </div>
      <div>
        <h4 className="font-semibold text-gray-900 mb-3">AI Grade</h4>
        <div className="space-y-2">
          {[{ key: "all", label: "All Grades" }, { key: "A", label: "Grade A — Premium" }, { key: "B", label: "Grade B — Good" }, { key: "C", label: "Grade C — Basic" }].map((g) => (
            <button key={g.key} onClick={() => setGrade(g.key)}
              className={`w-full text-left px-3 py-2 rounded-xl text-sm transition-all ${grade === g.key ? "bg-green-100 text-green-800 font-semibold" : "text-gray-600 hover:bg-gray-50"}`}>
              {g.label}
            </button>
          ))}
        </div>
      </div>
      <div>
        <h4 className="font-semibold text-gray-900 mb-3">Max Price: ₹{maxPrice}/unit</h4>
        <input type="range" min={10} max={1000} step={10} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-green-600" />
        <div className="flex justify-between text-xs text-gray-400 mt-1"><span>₹10</span><span>₹1000</span></div>
      </div>
      <button onClick={clearFilters} className="w-full py-2 border border-gray-200 rounded-xl text-sm text-gray-600 hover:bg-gray-50 transition-colors">
        Clear All Filters
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search bar */}
        <div className="flex gap-3 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input value={search} onChange={(e) => setSearch(e.target.value)}
              placeholder="Search crops, products..."
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-green-400 text-sm" />
          </div>
          <button onClick={() => setSidebarOpen(!sidebarOpen)}
            className="flex items-center gap-2 px-4 py-3 border border-gray-200 rounded-xl bg-white text-gray-600 hover:bg-gray-50 text-sm font-medium md:hidden">
            <SlidersHorizontal className="w-4 h-4" /> Filters
          </button>
        </div>

        <div className="flex gap-6">
          {/* Desktop sidebar */}
          <div className="hidden md:block w-56 flex-shrink-0 bg-white rounded-2xl border border-gray-100 p-5 h-fit sticky top-24">
            <FilterSidebar />
          </div>

          {/* Mobile sidebar overlay */}
          {sidebarOpen && (
            <div className="fixed inset-0 z-50 md:hidden">
              <div className="absolute inset-0 bg-black/40" onClick={() => setSidebarOpen(false)}></div>
              <div className="absolute right-0 top-0 bottom-0 w-72 bg-white p-6 overflow-y-auto">
                <div className="flex justify-between mb-5">
                  <h3 className="font-bold text-gray-900">Filters</h3>
                  <button onClick={() => setSidebarOpen(false)}><X className="w-5 h-5" /></button>
                </div>
                <FilterSidebar />
              </div>
            </div>
          )}

          {/* Products grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-4">
              <p className="text-gray-500 text-sm"><span className="font-semibold text-gray-900">{products.length}</span> products found</p>
            </div>
            {products.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
                <p className="text-5xl mb-4">🔍</p>
                <h3 className="font-semibold text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-500 text-sm">Try different filters or search terms</p>
                <button onClick={clearFilters} className="mt-4 text-green-700 font-medium hover:underline text-sm">Clear filters</button>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {products.map((product, i) => (
                  <motion.div key={product.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                    <Link href={`/buyer/products/${product.id}`} className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all group block">
                      <div className="bg-gradient-to-br from-green-50 to-emerald-50 h-36 flex items-center justify-center text-6xl group-hover:scale-105 transition-transform overflow-hidden">
                        {CATEGORY_EMOJI[product.category]}
                      </div>
                      <div className="p-4">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <h3 className="font-semibold text-gray-900 line-clamp-1 group-hover:text-green-700 transition-colors">{product.name}</h3>
                          {product.grade && (
                            <span className={`px-2 py-0.5 rounded-full text-xs font-bold flex-shrink-0 ${product.grade === "A" ? "grade-a" : product.grade === "B" ? "grade-b" : "grade-c"}`}>
                              {product.grade}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-400 mb-2">📍 {product.farmerLocation}</p>
                        <p className="text-xs text-gray-500 line-clamp-2 mb-3">{product.description}</p>
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="text-xl font-extrabold text-green-700">₹{product.price}</span>
                            <span className="text-gray-400 text-sm">/{product.unit}</span>
                          </div>
                          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                            {product.quantity} {product.unit}
                          </span>
                        </div>
                        <button className="w-full mt-3 py-2 bg-green-gradient text-white rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity">
                          View Details
                        </button>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BuyerProducts() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-4 border-green-400 border-t-transparent rounded-full animate-spin"></div></div>}>
      <ProductsContent />
    </Suspense>
  );
}
