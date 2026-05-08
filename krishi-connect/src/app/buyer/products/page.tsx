"use client";
import { useState, useEffect, useCallback, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { Search, SlidersHorizontal, X, RefreshCw, MapPin, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

interface Product {
  id: string;
  farmerId: string;
  farmerName: string;
  farmerLocation: string;
  farmerPhone: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  price: number;
  images: string[];
  grade: "A" | "B" | "C" | null;
  description?: string;
  createdAt: string;
  inStock: boolean;
}

const CATEGORY_EMOJI: Record<string, string> = {
  vegetables: "🥬", fruits: "🍎", grains: "🌾", pulses: "🫘", others: "🌿",
};

const GRADE_COLOR: Record<string, string> = {
  A: "bg-emerald-100 text-emerald-800 border-emerald-200",
  B: "bg-yellow-100 text-yellow-800 border-yellow-200",
  C: "bg-red-100 text-red-800 border-red-200",
};

function ProductCard({ product, index }: { product: Product; index: number }) {
  const [imgError, setImgError] = useState(false);
  const hasImage = product.images?.[0] && !imgError;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.04, 0.4) }}
      whileHover={{ y: -4 }}
    >
      <Link href={`/buyer/products/${product.id}`} className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:border-green-200 transition-all group block">
        {/* Product Image */}
        <div className="relative h-44 overflow-hidden">
          {hasImage ? (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              onError={() => setImgError(true)}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center text-7xl group-hover:scale-105 transition-transform">
              {CATEGORY_EMOJI[product.category] || "🌿"}
            </div>
          )}
          {/* Grade Badge */}
          {product.grade && (
            <span className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-black border shadow-sm ${GRADE_COLOR[product.grade]}`}>
              Grade {product.grade}
            </span>
          )}
          {/* In Stock */}
          {product.inStock && (
            <span className="absolute top-3 left-3 bg-green-600 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-sm">
              In Stock
            </span>
          )}
        </div>

        <div className="p-4">
          <h3 className="font-bold text-gray-900 line-clamp-1 group-hover:text-green-700 transition-colors text-base mb-1">
            {product.name}
          </h3>
          <div className="flex items-center gap-1 text-xs text-gray-400 mb-2">
            <MapPin className="w-3 h-3" />
            <span className="truncate">{product.farmerLocation}</span>
          </div>
          <p className="text-xs text-gray-500 line-clamp-2 mb-3 leading-relaxed">{product.description}</p>
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xl font-extrabold text-green-700">₹{product.price}</span>
              <span className="text-gray-400 text-sm">/{product.unit}</span>
            </div>
            <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
              {product.quantity} {product.unit}
            </span>
          </div>
          <div className="mt-3 py-2.5 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl text-sm font-semibold text-center group-hover:from-green-500 group-hover:to-emerald-500 transition-all">
            View Details →
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

function ProductSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
      <div className="h-44 skeleton" />
      <div className="p-4 space-y-3">
        <div className="h-4 skeleton rounded w-3/4" />
        <div className="h-3 skeleton rounded w-1/2" />
        <div className="h-3 skeleton rounded w-full" />
        <div className="flex justify-between items-center">
          <div className="h-6 skeleton rounded w-20" />
          <div className="h-5 skeleton rounded w-16" />
        </div>
      </div>
    </div>
  );
}

function ProductsContent() {
  const searchParams = useSearchParams();
  const { user, token, isLoading } = useAuth();
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "all");
  const [grade, setGrade] = useState(searchParams.get("grade") || "all");
  const [maxPrice, setMaxPrice] = useState(500);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (!isLoading && !user) router.push("/login");
  }, [user, isLoading, router]);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (category !== "all") params.set("category", category);
      if (search) params.set("search", search);
      if (grade !== "all") params.set("grade", grade);
      const res = await fetch(`/api/products?${params}`);
      const data = await res.json();
      const filtered = (data.products || []).filter((p: Product) => p.price <= maxPrice);
      setProducts(filtered);
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [category, search, grade, maxPrice]);

  useEffect(() => {
    if (user) fetchProducts();
  }, [user, fetchProducts]);

  const clearFilters = () => {
    setSearch(""); setCategory("all"); setGrade("all"); setMaxPrice(500);
  };

  const FilterSidebar = () => (
    <div className="space-y-6">
      <div>
        <h4 className="font-semibold text-gray-900 mb-3 text-sm uppercase tracking-wider">Category</h4>
        <div className="space-y-1">
          {[{ key: "all", label: "All Categories", emoji: "🛒" }, ...Object.entries(CATEGORY_EMOJI).map(([k, e]) => ({ key: k, label: k.charAt(0).toUpperCase() + k.slice(1), emoji: e }))].map((c) => (
            <button key={c.key} onClick={() => setCategory(c.key)}
              className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm transition-all ${category === c.key ? "bg-green-100 text-green-800 font-semibold" : "text-gray-600 hover:bg-gray-50"}`}>
              <span>{c.emoji}</span> {c.label}
            </button>
          ))}
        </div>
      </div>
      <div>
        <h4 className="font-semibold text-gray-900 mb-3 text-sm uppercase tracking-wider">AI Grade</h4>
        <div className="space-y-1">
          {[{ key: "all", label: "All Grades", icon: "⭐" }, { key: "A", label: "Grade A — Premium", icon: "🟢" }, { key: "B", label: "Grade B — Good", icon: "🟡" }, { key: "C", label: "Grade C — Basic", icon: "🔴" }].map((g) => (
            <button key={g.key} onClick={() => setGrade(g.key)}
              className={`w-full flex items-center gap-2 text-left px-3 py-2.5 rounded-xl text-sm transition-all ${grade === g.key ? "bg-green-100 text-green-800 font-semibold" : "text-gray-600 hover:bg-gray-50"}`}>
              <span>{g.icon}</span> {g.label}
            </button>
          ))}
        </div>
      </div>
      <div>
        <h4 className="font-semibold text-gray-900 mb-3 text-sm uppercase tracking-wider">Max Price: ₹{maxPrice}/unit</h4>
        <input type="range" min={10} max={500} step={5} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-green-600" />
        <div className="flex justify-between text-xs text-gray-400 mt-1"><span>₹10</span><span>₹500</span></div>
      </div>
      <button onClick={clearFilters} className="w-full py-2.5 border border-gray-200 rounded-xl text-sm text-gray-600 hover:bg-gray-50 transition-colors font-medium">
        Clear All Filters
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-black text-gray-900">Browse Produce</h1>
            <p className="text-gray-500 text-sm mt-0.5">Fresh from verified Indian farms</p>
          </div>
          <button onClick={fetchProducts} disabled={loading} className="flex items-center gap-2 text-sm text-gray-500 hover:text-green-700 transition-colors">
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>

        {/* Search bar */}
        <div className="flex gap-3 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input value={search} onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && fetchProducts()}
              placeholder="Search tomatoes, wheat, rice, mangoes..."
              className="w-full pl-12 pr-4 py-3.5 border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-green-400 text-sm shadow-sm" />
          </div>
          <button onClick={() => setSidebarOpen(!sidebarOpen)}
            className="flex items-center gap-2 px-4 py-3 border border-gray-200 rounded-xl bg-white text-gray-600 hover:bg-gray-50 text-sm font-medium md:hidden shadow-sm">
            <SlidersHorizontal className="w-4 h-4" /> Filters
          </button>
        </div>

        <div className="flex gap-6">
          {/* Desktop sidebar */}
          <div className="hidden md:block w-56 flex-shrink-0 bg-white rounded-2xl border border-gray-100 p-5 h-fit sticky top-24 shadow-sm">
            <FilterSidebar />
          </div>

          {/* Mobile sidebar overlay */}
          <AnimatePresence>
            {sidebarOpen && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 md:hidden">
                <div className="absolute inset-0 bg-black/40" onClick={() => setSidebarOpen(false)} />
                <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} className="absolute right-0 top-0 bottom-0 w-72 bg-white p-6 overflow-y-auto shadow-2xl">
                  <div className="flex justify-between mb-5">
                    <h3 className="font-bold text-gray-900">Filters</h3>
                    <button onClick={() => setSidebarOpen(false)}><X className="w-5 h-5" /></button>
                  </div>
                  <FilterSidebar />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Products grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-4">
              <p className="text-gray-500 text-sm">
                <span className="font-semibold text-gray-900">{loading ? "..." : products.length}</span> products found
              </p>
              <div className="flex items-center gap-1 text-xs text-emerald-700 font-medium">
                <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                Live data — updates every time you search
              </div>
            </div>

            {loading ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[...Array(6)].map((_, i) => <ProductSkeleton key={i} />)}
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
                <p className="text-5xl mb-4">🔍</p>
                <h3 className="font-semibold text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-500 text-sm">Try different filters or search terms</p>
                <button onClick={clearFilters} className="mt-4 text-green-700 font-medium hover:underline text-sm">Clear filters</button>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {products.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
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
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-4 border-green-400 border-t-transparent rounded-full animate-spin" /></div>}>
      <ProductsContent />
    </Suspense>
  );
}
