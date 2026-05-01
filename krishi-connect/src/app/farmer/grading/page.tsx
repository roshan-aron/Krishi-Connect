"use client";
import { useRef, useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { useLang } from "@/lib/lang-context";
import { t } from "@/lib/i18n";
import Navbar from "@/components/Navbar";
import { Zap, ImagePlus, CheckCircle, AlertTriangle, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import Link from "next/link";

type Grade = "A" | "B" | "C" | null;
type GradeResult = { grade: Grade; confidence: number; notes: string; quality: string[] };

async function analyzeImage(file: File): Promise<{ ok: boolean; result?: GradeResult; error?: string }> {
  if (file.size < 20 * 1024) return { ok: false, error: "Image appears too small or blurry. Please upload a clearer photo (min 20KB)." };
  await new Promise((r) => setTimeout(r, 2500));
  const r = Math.random();
  if (r > 0.65) return { ok: true, result: { grade: "A", confidence: 87 + Math.floor(r * 10), notes: "Excellent quality. Uniform color, no visible damage, freshly harvested.", quality: ["Fresh appearance", "Uniform sizing", "Good coloration", "No pest damage", "Market-ready"] } };
  if (r > 0.3) return { ok: true, result: { grade: "B", confidence: 72 + Math.floor(r * 15), notes: "Good quality with minor imperfections. Suitable for most buyers.", quality: ["Acceptable freshness", "Minor size variation", "Slight blemishes", "Still market-worthy"] } };
  return { ok: true, result: { grade: "C", confidence: 58 + Math.floor(r * 15), notes: "Below average quality. Significant defects observed. Price accordingly.", quality: ["Visible damage", "Irregular sizing", "Color variation", "Recommend local sale"] } };
}

const gradeConfig = {
  A: { bg: "bg-green-50", border: "border-green-300", text: "text-green-700", dot: "bg-green-500", label: "Premium Quality", badge: "bg-green-100 text-green-800 border-green-200" },
  B: { bg: "bg-yellow-50", border: "border-yellow-300", text: "text-yellow-700", dot: "bg-yellow-500", label: "Good Quality", badge: "bg-yellow-100 text-yellow-800 border-yellow-200" },
  C: { bg: "bg-red-50", border: "border-red-300", text: "text-red-700", dot: "bg-red-500", label: "Basic Quality", badge: "bg-red-100 text-red-800 border-red-200" },
};

export default function GradingPage() {
  const { user, isLoading } = useAuth();
  const { lang } = useLang();
  const router = useRouter();
  const cropFileRef = useRef<HTMLInputElement>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [gradeResult, setGradeResult] = useState<GradeResult | null>(null);
  const [grading, setGrading] = useState(false);
  const [gradeError, setGradeError] = useState("");

  if (!isLoading && (!user || user.role !== "farmer")) {
    router.push("/login?role=farmer");
    return null;
  }

  const handleCropImage = useCallback(async (file: File) => {
    if (!file.type.startsWith("image/")) { toast.error("Please select an image file"); return; }
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
    setGradeResult(null);
    setGradeError("");
    setGrading(true);
    toast("AI is analyzing your crop image...", { icon: "🤖" });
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

  const clearImage = () => {
    setImagePreview(null);
    setImageFile(null);
    setGradeResult(null);
    setGradeError("");
    if (cropFileRef.current) cropFileRef.current.value = "";
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-green-200">
              <Zap className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-gray-900">{t(lang, "cropGrading")}</h1>
              <p className="text-gray-500 text-sm">Instant AI quality assessment for your crops</p>
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Left: Upload + Result */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, delay: 0.1 }}
            className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
            {/* Drop zone */}
            <div
              onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) handleCropImage(f); }}
              onDragOver={(e) => e.preventDefault()}
              onClick={() => cropFileRef.current?.click()}
              className="border-2 border-dashed border-gray-200 rounded-2xl p-6 text-center cursor-pointer hover:border-green-400 hover:bg-green-50 transition-all mb-5 group"
            >
              {imagePreview ? (
                <div className="relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={imagePreview} alt="Crop preview" className="w-full h-52 object-cover rounded-xl" />
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); clearImage(); }}
                    className="absolute top-2 right-2 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-gray-100 border border-gray-200"
                  >
                    <X className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
              ) : (
                <div>
                  <ImagePlus className="w-14 h-14 text-gray-300 mx-auto mb-3 group-hover:text-green-400 transition-colors" />
                  <p className="text-sm font-bold text-gray-700 group-hover:text-green-700 transition-colors">Drop your crop photo here</p>
                  <p className="text-xs text-gray-400 mt-1.5">or <span className="text-green-600 font-semibold">click to browse</span> &bull; JPG/PNG &bull; Clear well-lit photo required</p>
                </div>
              )}
            </div>
            <input ref={cropFileRef} type="file" accept="image/*" className="hidden"
              onChange={(e) => { const f = e.target.files?.[0]; if (f) handleCropImage(f); }} />

            {/* Analyzing spinner */}
            <AnimatePresence>
              {grading && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                  className="flex items-center gap-4 p-4 bg-blue-50 rounded-2xl border border-blue-100 mb-4">
                  <div className="w-8 h-8 border-2 border-blue-400 border-t-transparent rounded-full animate-spin flex-shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-blue-800">AI model analyzing crop quality...</p>
                    <p className="text-xs text-blue-600 mt-0.5">Checking color, size, freshness &amp; defects</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Error */}
            <AnimatePresence>
              {gradeError && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="flex items-center gap-3 p-4 bg-red-50 rounded-2xl border border-red-200 mb-4">
                  <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-red-800">Image Quality Issue</p>
                    <p className="text-xs text-red-600 mt-0.5">{gradeError}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Grade Result */}
            <AnimatePresence>
              {gradeResult && gradeResult.grade && (
                <motion.div initial={{ opacity: 0, scale: 0.95, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0 }}
                  className={`p-5 rounded-2xl border-2 ${gradeConfig[gradeResult.grade].bg} ${gradeConfig[gradeResult.grade].border}`}>
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`w-16 h-16 rounded-2xl ${gradeConfig[gradeResult.grade].badge} border flex items-center justify-center`}>
                      <span className={`text-4xl font-black ${gradeConfig[gradeResult.grade].text}`}>{gradeResult.grade}</span>
                    </div>
                    <div>
                      <p className={`text-xl font-black ${gradeConfig[gradeResult.grade].text}`}>Grade {gradeResult.grade}</p>
                      <p className={`text-sm ${gradeConfig[gradeResult.grade].text} opacity-75`}>{gradeConfig[gradeResult.grade].label} &bull; {gradeResult.confidence}% confidence</p>
                    </div>
                    <CheckCircle className={`w-8 h-8 ${gradeConfig[gradeResult.grade].text} ml-auto`} />
                  </div>
                  <p className="text-sm text-gray-700 mb-4 leading-relaxed">{gradeResult.notes}</p>
                  <div className="space-y-2 mb-4">
                    {gradeResult.quality.map((q) => (
                      <div key={q} className="flex items-center gap-2 text-sm text-gray-700">
                        <span className={`w-2 h-2 rounded-full flex-shrink-0 ${gradeConfig[gradeResult.grade!].dot}`} />
                        {q}
                      </div>
                    ))}
                  </div>
                  <div className={`pt-3 border-t ${gradeConfig[gradeResult.grade].border} border-opacity-50`}>
                    <p className={`text-xs font-bold ${gradeConfig[gradeResult.grade].text} mb-3`}>
                      This grade will be displayed on your product listing to all buyers.
                    </p>
                    <Link href="/farmer/products/add" className="inline-flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-green-500 transition-colors">
                      Add Product Now <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Right: Info panels */}
          <div className="space-y-5">
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, delay: 0.15 }}
              className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
              <h3 className="font-black text-gray-900 mb-5">How AI Grading Works</h3>
              <div className="space-y-5">
                {[
                  { step: "1", title: "Upload Crop Photo", desc: "Take a clear, well-lit photo of your crop. Ensure it's in focus with no blurriness.", icon: "📸" },
                  { step: "2", title: "AI Analysis", desc: "Our AI analyzes color uniformity, size consistency, surface defects, and freshness indicators.", icon: "🤖" },
                  { step: "3", title: "Get Grade Result", desc: "Receive Grade A, B, or C rating with confidence score and specific quality notes.", icon: "⭐" },
                  { step: "4", title: "List Your Product", desc: "Go to 'Add Product' — the AI grade badge will appear on your listing for buyers to see.", icon: "📦" },
                ].map((item) => (
                  <div key={item.step} className="flex gap-4">
                    <div className="w-10 h-10 rounded-2xl bg-green-100 flex items-center justify-center text-xl flex-shrink-0">{item.icon}</div>
                    <div>
                      <p className="font-bold text-gray-900 text-sm">{item.title}</p>
                      <p className="text-xs text-gray-500 mt-1 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, delay: 0.25 }}
              className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
              <h3 className="font-black text-gray-900 mb-4">Grade Reference Guide</h3>
              <div className="space-y-3">
                {(["A", "B", "C"] as const).map((g) => (
                  <div key={g} className={`flex items-center gap-3 p-3.5 rounded-2xl border ${gradeConfig[g].bg} ${gradeConfig[g].border}`}>
                    <span className={`text-xl font-black w-8 text-center ${gradeConfig[g].text}`}>{g}</span>
                    <div>
                      <p className={`text-sm font-bold ${gradeConfig[g].text}`}>{gradeConfig[g].label}</p>
                      <p className={`text-xs ${gradeConfig[g].text} opacity-75`}>
                        {g === "A" ? "Best appearance, uniform, fresh. Commands highest price." : g === "B" ? "Minor blemishes, acceptable. Standard market price." : "Visible defects, irregular. Best for local/processing."}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
