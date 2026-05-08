"use client";
import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { useLang } from "@/lib/lang-context";
import { t } from "@/lib/i18n";
import Navbar from "@/components/Navbar";
import { Search, TrendingUp, Package, Star, ArrowRight, MapPin, Sparkles, ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

interface Product {
  id: string; farmerId: string; farmerName: string; farmerLocation: string;
  name: string; category: string; quantity: number; unit: string; price: number;
  images: string[]; grade: "A" | "B" | "C" | null; description?: string; inStock: boolean;
}

const CATEGORIES = [
  { key: "all", emoji: "🛒", labelKey: "products" },
  { key: "vegetables", emoji: "🥬", labelKey: "vegetables" },
  { key: "fruits", emoji: "🍎", labelKey: "fruits" },
  { key: "grains", emoji: "🌾", labelKey: "grains" },
  { key: "pulses", emoji: "🫘", labelKey: "pulses" },
  { key: "others", emoji: "🌿", labelKey: "others" },
];

const CATEGORY_EMOJI: Record<string, string> = { vegetables: "🥬", fruits: "🍎", grains: "🌾", pulses: "🫘", others: "🌿" };

function ProductCard({ product, index, showBuy }: { product: Product; index: number; showBuy?: boolean }) {
  const [imgErr, setImgErr] = useState(false);
  const hasImg = product.images?.[0] && !imgErr;
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.07 }} whileHover={{ y: -5 }}>
      <Link href={`/buyer/products/${product.id}`} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-lg hover:border-green-200 transition-all group block">
        <div className="relative h-36 overflow-hidden">
          {hasImg ? (<Image src={product.images[0]} alt={product.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" onError={() => setImgErr(true)} sizes="33vw" />) : (<div className="w-full h-full bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center text-5xl">{CATEGORY_EMOJI[product.category]}</div>)}
          {product.grade && (<span className="absolute top-2 right-2 bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-black px-2 py-0.5 rounded-full shadow-sm">Grade {product.grade}</span>)}
        </div>
        <div className="p-4">
          <h3 className="font-bold text-gray-900 line-clamp-1 group-hover:text-green-700 transition-colors">{product.name}</h3>
          <p className="text-xs text-gray-400 mb-2 flex items-center gap-1"><MapPin className="w-3 h-3" />{product.farmerLocation}</p>
          <div className="flex items-center justify-between">
            <div><span className="text-lg font-black text-green-700">₹{product.price}</span><span className="text-gray-400 text-sm">/{product.unit}</span></div>
            <span className="text-xs text-green-600 font-bold bg-green-50 px-2 py-1 rounded-full border border-green-100">{product.quantity} {product.unit}</span>
          </div>
          {showBuy && (<div className="mt-3 py-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl text-xs font-bold text-center flex items-center justify-center gap-1 group-hover:from-green-500 group-hover:to-emerald-500"><ShoppingCart className="w-3 h-3" /> Buy Now</div>)}
        </div>
      </Link>
    </motion.div>
  );
}

export default function BuyerDashboard() {
  const { user, token, isLoading } = useAuth();
  const { lang } = useLang();
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [mounted, setMounted] = useState(false);
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [recommendedProducts, setRecommendedProducts] = useState<Product[]>([]);
  const [trendingProducts, setTrendingProducts] = useState<Product[]>([]);
  const [totalProducts, setTotalProducts] = useState(0);
  const [loadingProducts, setLoadingProducts] = useState(true);

  useEffect(() => { setMounted(true); }, []);
  useEffect(() => { if (!isLoading && (!user || user.role !== "buyer")) router.push("/login?role=buyer"); }, [user, isLoading, router]);

  const fetchData = useCallback(async () => {
    setLoadingProducts(true);
    try {
      const [gradeRes, allRes, recRes] = await Promise.all([
        fetch("/api/products?grade=A"),
        fetch("/api/products"),
        fetch("/api/products/recommendations", { headers: token ? { Authorization: `Bearer ${token}` } : {} }),
      ]);
      const [gradeData, allData, recData] = await Promise.all([gradeRes.json(), allRes.json(), recRes.json()]);
      setFeaturedProducts((gradeData.products || []).slice(0, 6));
      setTotalProducts(allData.total || 0);
      setRecommendedProducts(recData.recommended || []);
      setTrendingProducts(recData.trending || []);
    } catch { /* ignore */ } finally { setLoadingProducts(false); }
  }, [token]);

  useEffect(() => { if (user) fetchData(); }, [user, fetchData]);

  if (!mounted || isLoading || !user) {
    return (<div className="min-h-screen bg-gray-50 flex items-center justify-center"><div className="w-10 h-10 border-4 border-green-200 border-t-green-500 rounded-full animate-spin" /></div>);
  }

  const handleSearch = (e: React.FormEvent) => { e.preventDefault(); router.push(`/buyer/products?search=${encodeURIComponent(search)}`); };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Search */}
      <div className="bg-gradient-to-r from-green-600 via-green-700 to-emerald-700 py-12 px-4 relative overflow-hidden">
        <div className="absolute inset-0"><div className="absolute top-0 left-1/4 w-64 h-64 bg-white/10 rounded-full blur-3xl" /><div className="absolute bottom-0 right-1/4 w-80 h-80 bg-yellow-300/10 rounded-full blur-3xl" /></div>
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-3xl sm:text-4xl font-black text-white mb-2">{t(lang, "welcome")}, {user.name}! 👋</h1>
            <p className="text-green-100 mb-7 text-lg">Find fresh produce directly from {totalProducts}+ verified Indian farmers</p>
            <form onSubmit={handleSearch} className="flex gap-3 max-w-xl mx-auto">
              <div className="flex-1 relative group"><Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-green-500" /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={`${t(lang, "search")} tomatoes, wheat, rice...`} className="w-full pl-12 pr-4 py-4 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-white/50 text-sm shadow-lg bg-white" /></div>
              <motion.button type="submit" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} className="bg-yellow-400 text-green-900 px-6 py-4 rounded-xl font-black hover:bg-yellow-300 shadow-lg">{t(lang, "search")}</motion.button>
            </form>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: "Products Available", value: loadingProducts ? "..." : `${totalProducts}+`, icon: Package, bg: "bg-green-100", color: "text-green-700" },
            { label: "Grade A Produce", value: loadingProducts ? "..." : `${featuredProducts.length}+`, icon: Star, bg: "bg-amber-100", color: "text-amber-700" },
            { label: "Farm to Table", value: "0 Days", icon: TrendingUp, bg: "bg-purple-100", color: "text-purple-700" },
          ].map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} whileHover={{ y: -3 }} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <div className={`w-11 h-11 rounded-xl ${s.bg} flex items-center justify-center mb-3`}><s.icon className={`w-5 h-5 ${s.color}`} /></div>
              <p className="text-2xl font-black text-gray-900 mb-1">{s.value}</p><p className="text-gray-500 text-sm">{s.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Categories */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4"><h2 className="text-xl font-black text-gray-900">{t(lang, "category")}</h2><Link href="/buyer/products" className="text-sm text-green-700 font-bold hover:text-green-600 flex items-center gap-1">Browse All <ArrowRight className="w-4 h-4" /></Link></div>
          <div className="flex gap-3 overflow-x-auto pb-2 hide-scrollbar">
            {CATEGORIES.map((cat, i) => (
              <motion.div key={cat.key} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}>
                <Link href={`/buyer/products${cat.key !== "all" ? `?category=${cat.key}` : ""}`} className="flex-shrink-0 flex flex-col items-center gap-2 bg-white border border-gray-100 rounded-2xl p-4 w-24 hover:shadow-md hover:border-green-200 hover:-translate-y-1 transition-all group shadow-sm">
                  <span className="text-3xl group-hover:scale-110 transition-transform">{cat.emoji}</span>
                  <span className="text-xs font-bold text-gray-700 text-center group-hover:text-green-700 capitalize">{cat.key === "all" ? "All" : cat.key}</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Recommended For You */}
        {recommendedProducts.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2"><Sparkles className="w-5 h-5 text-purple-500" /><h2 className="text-xl font-black text-gray-900">Recommended For You</h2></div>
              <Link href="/buyer/products" className="flex items-center gap-1 text-green-700 text-sm font-bold hover:text-green-600">View all <ArrowRight className="w-4 h-4" /></Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {recommendedProducts.slice(0, 3).map((p, i) => (<ProductCard key={p.id} product={p} index={i} showBuy />))}
            </div>
          </div>
        )}

        {/* Trending Near You */}
        {(() => {
          const displayedRecIds = new Set(recommendedProducts.slice(0, 3).map(p => p.id));
          const uniqueTrending = trendingProducts.filter(p => !displayedRecIds.has(p.id));
          if (uniqueTrending.length === 0) return null;
          return (
            <div className="mb-8">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2"><TrendingUp className="w-5 h-5 text-orange-500" /><h2 className="text-xl font-black text-gray-900">Trending Near You</h2></div>
                <Link href="/buyer/products?grade=A" className="flex items-center gap-1 text-green-700 text-sm font-bold hover:text-green-600">View all <ArrowRight className="w-4 h-4" /></Link>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {uniqueTrending.slice(0, 3).map((p, i) => (<ProductCard key={p.id} product={p} index={i} showBuy />))}
              </div>
            </div>
          );
        })()}

        {/* Grade A Products */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2"><Star className="w-5 h-5 text-yellow-500 fill-yellow-400" /><h2 className="text-xl font-black text-gray-900">{t(lang, "grade")} A — Top Quality</h2></div>
            <Link href="/buyer/products?grade=A" className="flex items-center gap-1 text-green-700 text-sm font-bold hover:text-green-600">View all <ArrowRight className="w-4 h-4" /></Link>
          </div>
          {loadingProducts ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{[...Array(6)].map((_, i) => (<div key={i} className="bg-white rounded-2xl border border-gray-100 overflow-hidden"><div className="h-36 skeleton" /><div className="p-4 space-y-2"><div className="h-4 skeleton rounded w-3/4" /><div className="h-3 skeleton rounded w-1/2" /></div></div>))}</div>
          ) : featuredProducts.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-2xl border border-gray-100"><p className="text-4xl mb-3">🌾</p><p className="text-gray-500">No Grade A products yet.</p></div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {(() => {
                const displayedIds = new Set([
                  ...recommendedProducts.slice(0, 3).map(p => p.id),
                  ...trendingProducts.filter(p => !recommendedProducts.slice(0, 3).find(r => r.id === p.id)).slice(0, 3).map(p => p.id)
                ]);
                const uniqueFeatured = featuredProducts.filter(p => !displayedIds.has(p.id));
                return uniqueFeatured.slice(0, 6).map((p, i) => (<ProductCard key={p.id} product={p} index={i} showBuy />));
              })()}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
