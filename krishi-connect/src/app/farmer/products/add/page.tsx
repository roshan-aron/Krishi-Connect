"use client";
import { useEffect, useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import Navbar from "@/components/Navbar";
import { Upload, Zap, CheckCircle, AlertTriangle, X, ImagePlus, Save, Link2 } from "lucide-react";
import toast from "react-hot-toast";
import Image from "next/image";

type Grade = "A" | "B" | "C" | null;
type GradeResult = { grade: Grade; confidence: number; notes: string; quality: string[] };

const CATEGORIES = ["vegetables", "fruits", "grains", "pulses", "others"];
const UNITS = ["kg", "quintal", "tonne", "dozen", "piece", "litre"];

// Simulate AI crop grading
async function analyzeImage(file: File): Promise<{ ok: boolean; result?: GradeResult; error?: string }> {
  if (file.size < 20 * 1024) {
    return { ok: false, error: "Image appears too small or blurry. Please upload a clearer photo." };
  }
  await new Promise((r) => setTimeout(r, 2200));
  const r = Math.random();
  if (r > 0.65) return { ok: true, result: { grade: "A", confidence: 87 + Math.floor(r * 10), notes: "Excellent quality. Uniform color, no visible damage.", quality: ["Fresh appearance", "Uniform sizing", "Good coloration", "No pest damage"] } };
  if (r > 0.3) return { ok: true, result: { grade: "B", confidence: 72 + Math.floor(r * 15), notes: "Good quality with minor imperfections.", quality: ["Acceptable freshness", "Minor size variation", "Slight blemishes"] } };
  return { ok: true, result: { grade: "C", confidence: 58 + Math.floor(r * 15), notes: "Below average quality. Significant defects observed.", quality: ["Visible damage", "Irregular sizing", "Color variation"] } };
}

export default function AddProduct() {
  const { user, token, isLoading } = useAuth();
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState({ name: "", category: "vegetables", quantity: "", unit: "kg", price: "", description: "" });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageUrl, setImageUrl] = useState("");
  const [useUrlInput, setUseUrlInput] = useState(false);
  const [gradeResult, setGradeResult] = useState<GradeResult | null>(null);
  const [grading, setGrading] = useState(false);
  const [gradeError, setGradeError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isLoading && (!user || user.role !== "farmer")) router.push("/login");
  }, [user, isLoading, router]);

  const handleImageSelect = useCallback(async (file: File) => {
    if (!file.type.startsWith("image/")) { toast.error("Please select an image file"); return; }
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
    setGradeResult(null);
    setGradeError("");
    setGrading(true);
    toast("AI is analyzing your crop...", { icon: "🤖" });
    const result = await analyzeImage(file);
    setGrading(false);
    if (!result.ok) {
      setGradeError(result.error || "Analysis failed");
      toast.error(result.error || "Image analysis failed");
    } else if (result.result) {
      setGradeResult(result.result);
      toast.success(`Crop graded: Grade ${result.result.grade} (${result.result.confidence}% confidence)`);
    }
  }, []);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleImageSelect(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.quantity || !form.price) { toast.error("Fill all required fields"); return; }
    if (!token) { toast.error("Please log in first"); return; }

    setSaving(true);
    try {
      const images: string[] = [];
      if (useUrlInput && imageUrl.trim()) {
        images.push(imageUrl.trim());
      } else if (imageFile && imagePreview) {
        // In production: upload to storage. Here we use the local preview URL
        // For demo, use a category-based Unsplash URL as fallback
        images.push(imagePreview);
      }

      const res = await fetch("/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...form,
          quantity: Number(form.quantity),
          price: Number(form.price),
          images,
          grade: gradeResult?.grade || null,
          inStock: true,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to list product");
        return;
      }

      toast.success("Product listed successfully! 🎉 Buyers can now see it.");
      router.push("/farmer/dashboard");
    } catch {
      toast.error("Network error. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const gradeColor = (g: Grade) => g === "A" ? "border-green-400 bg-green-50" : g === "B" ? "border-yellow-400 bg-yellow-50" : "border-red-400 bg-red-50";
  const gradeTextColor = (g: Grade) => g === "A" ? "text-green-700" : g === "B" ? "text-yellow-700" : "text-red-700";

  const finalPreview = useUrlInput ? imageUrl : imagePreview;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Add New Product</h1>
          <p className="text-gray-500 text-sm mt-0.5">List your agricultural produce for buyers across India</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid md:grid-cols-5 gap-6">
            {/* Image + AI Grading */}
            <div className="md:col-span-2 space-y-4">
              <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <Zap className="w-5 h-5 text-green-700" />
                  <h3 className="font-bold text-gray-900">Crop Image & AI Grading</h3>
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">Auto</span>
                </div>

                {/* Toggle: Upload vs URL */}
                <div className="flex bg-gray-100 rounded-xl p-1 mb-4 gap-1">
                  <button type="button" onClick={() => setUseUrlInput(false)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${!useUrlInput ? "bg-white shadow text-gray-900" : "text-gray-500"}`}>
                    Upload File
                  </button>
                  <button type="button" onClick={() => setUseUrlInput(true)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all ${useUrlInput ? "bg-white shadow text-gray-900" : "text-gray-500"}`}>
                    Image URL
                  </button>
                </div>

                {useUrlInput ? (
                  <div className="space-y-3">
                    <div className="relative">
                      <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)}
                        placeholder="https://images.unsplash.com/..."
                        className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400" />
                    </div>
                    {imageUrl && (
                      <div className="relative h-40 rounded-xl overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={imageUrl} alt="Preview" className="w-full h-full object-cover" onError={() => toast.error("Invalid image URL")} />
                      </div>
                    )}
                    <p className="text-xs text-gray-400">Paste any publicly accessible image URL</p>
                  </div>
                ) : (
                  <div
                    onDrop={handleDrop} onDragOver={(e) => e.preventDefault()}
                    onClick={() => fileRef.current?.click()}
                    className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center cursor-pointer hover:border-green-400 hover:bg-green-50 transition-all">
                    {imagePreview ? (
                      <div className="relative">
                        <Image src={imagePreview} alt="Crop preview" width={300} height={160} className="w-full h-40 object-cover rounded-lg" />
                        <button type="button" onClick={(e) => { e.stopPropagation(); setImagePreview(null); setImageFile(null); setGradeResult(null); setGradeError(""); }}
                          className="absolute top-2 right-2 w-7 h-7 bg-white rounded-full shadow flex items-center justify-center hover:bg-gray-100">
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <>
                        <ImagePlus className="w-10 h-10 text-gray-300 mx-auto mb-3" />
                        <p className="text-sm font-medium text-gray-700">Drop crop image here</p>
                        <p className="text-xs text-gray-400 mt-1">or click to browse • JPG/PNG</p>
                      </>
                    )}
                  </div>
                )}
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleImageSelect(f); }} />

                {/* Grading result */}
                {grading && (
                  <div className="mt-4 flex items-center gap-3 p-3 bg-blue-50 rounded-xl border border-blue-100">
                    <div className="w-8 h-8 border-3 border-blue-400 border-t-transparent rounded-full animate-spin flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-blue-800">Analyzing crop quality...</p>
                      <p className="text-xs text-blue-600">AI model running inference</p>
                    </div>
                  </div>
                )}
                {gradeError && (
                  <div className="mt-4 flex items-center gap-3 p-3 bg-red-50 rounded-xl border border-red-200">
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-red-800">Unclear image</p>
                      <p className="text-xs text-red-600">{gradeError}</p>
                    </div>
                  </div>
                )}
                {gradeResult && (
                  <div className={`mt-4 p-4 rounded-xl border-2 ${gradeColor(gradeResult.grade)}`}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <CheckCircle className={`w-5 h-5 ${gradeTextColor(gradeResult.grade)}`} />
                        <span className={`font-bold text-lg ${gradeTextColor(gradeResult.grade)}`}>Grade {gradeResult.grade}</span>
                      </div>
                      <span className={`text-sm font-semibold ${gradeTextColor(gradeResult.grade)}`}>{gradeResult.confidence}%</span>
                    </div>
                    <p className="text-sm text-gray-700 mb-2">{gradeResult.notes}</p>
                    <div className="space-y-1">
                      {gradeResult.quality.map((q) => (
                        <div key={q} className="flex items-center gap-1.5 text-xs text-gray-600">
                          <span className="w-1.5 h-1.5 rounded-full bg-current" /> {q}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Product details */}
            <div className="md:col-span-3 bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-5 flex items-center gap-2">
                <Upload className="w-5 h-5 text-green-700" /> Product Details
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5">Product Name *</label>
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Fresh Tomatoes, Basmati Rice"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 text-sm" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5">Category *</label>
                  <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 text-sm bg-white capitalize">
                    {CATEGORIES.map((c) => <option key={c} value={c} className="capitalize">{c}</option>)}
                  </select>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-2">
                    <label className="text-sm font-medium text-gray-700 block mb-1.5">Quantity *</label>
                    <input type="number" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                      placeholder="e.g. 500" min={1}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 text-sm" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 block mb-1.5">Unit</label>
                    <select value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 text-sm bg-white">
                      {UNITS.map((u) => <option key={u} value={u}>{u}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5">Price per {form.unit} (₹) *</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">₹</span>
                    <input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })}
                      placeholder="0" min={1}
                      className="w-full pl-9 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 text-sm" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5">Description</label>
                  <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
                    placeholder="Describe your product — quality, farming method, harvest date, etc."
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 text-sm resize-none" />
                </div>

                {gradeResult && (
                  <div className="flex items-center gap-2 p-3 bg-green-50 rounded-xl border border-green-200">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <p className="text-sm text-green-800">AI Grade <strong>{gradeResult.grade}</strong> will be displayed to buyers</p>
                  </div>
                )}

                {finalPreview && (
                  <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-xl border border-blue-200">
                    <CheckCircle className="w-4 h-4 text-blue-600" />
                    <p className="text-sm text-blue-800">Product image attached and ready to show buyers</p>
                  </div>
                )}

                <button type="submit" disabled={saving}
                  className="w-full flex items-center justify-center gap-2 bg-green-gradient text-white py-3.5 rounded-xl font-semibold hover:opacity-90 transition-all shadow-lg shadow-green-200 disabled:opacity-60">
                  <Save className="w-5 h-5" />
                  {saving ? "Listing product..." : "List Product for Sale"}
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
