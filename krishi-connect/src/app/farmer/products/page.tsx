"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import Navbar from "@/components/Navbar";
import { DEMO_PRODUCTS, Product } from "@/lib/db";
import { Plus, Edit2, Trash2, Package } from "lucide-react";
import toast from "react-hot-toast";

const CATEGORY_EMOJI: Record<string, string> = {
  vegetables: "🥬", fruits: "🍎", grains: "🌾", pulses: "🫘", others: "🌿",
};

export default function FarmerProducts() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    if (!isLoading && (!user || user.role !== "farmer")) router.push("/login");
  }, [user, isLoading, router]);

  useEffect(() => {
    if (user) setProducts(DEMO_PRODUCTS.filter((p) => p.farmerId === user.id || p.farmerId === "farmer_1"));
  }, [user]);

  const handleDelete = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    toast.success("Product removed");
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Products</h1>
            <p className="text-gray-500 text-sm mt-0.5">{products.length} products listed</p>
          </div>
          <Link href="/farmer/products/add"
            className="flex items-center gap-2 bg-green-gradient text-white px-5 py-2.5 rounded-xl font-semibold hover:opacity-90 transition-all shadow-lg shadow-green-200">
            <Plus className="w-5 h-5" /> Add Product
          </Link>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No products yet</h3>
            <p className="text-gray-500 mb-6">Add your first agricultural product to start selling.</p>
            <Link href="/farmer/products/add" className="bg-green-gradient text-white px-6 py-3 rounded-xl font-semibold hover:opacity-90">
              Add First Product
            </Link>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {products.map((product) => (
              <div key={product.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-md transition-all group">
                <div className="bg-green-50 h-32 flex items-center justify-center text-6xl">
                  {CATEGORY_EMOJI[product.category]}
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-semibold text-gray-900 line-clamp-1">{product.name}</h3>
                    {product.grade && (
                      <span className={`px-2 py-0.5 rounded-full text-xs font-bold flex-shrink-0 ${product.grade === "A" ? "grade-a" : product.grade === "B" ? "grade-b" : "grade-c"}`}>
                        {product.grade}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-500 line-clamp-2 mb-3">{product.description}</p>
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <span className="text-lg font-bold text-green-700">₹{product.price}</span>
                      <span className="text-gray-500 text-sm">/{product.unit}</span>
                    </div>
                    <span className="text-sm text-gray-500">{product.quantity} {product.unit}</span>
                  </div>
                  <div className="flex gap-2">
                    <Link href={`/farmer/products/edit/${product.id}`}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                      <Edit2 className="w-3.5 h-3.5" /> Edit
                    </Link>
                    <button onClick={() => handleDelete(product.id)}
                      className="flex items-center justify-center gap-1.5 px-3 py-2 border border-red-100 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
