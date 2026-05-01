"use client";
import { useEffect, useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import Navbar from "@/components/Navbar";
import { DEMO_FARMER_PROFILES } from "@/lib/db";
import {
  Shield, Upload, CheckCircle, Clock, XCircle, MapPin,
  Scaling, Sprout, Save, Camera, Zap, AlertTriangle, X, ImagePlus,
  User, Leaf,
} from "lucide-react";
import toast from "react-hot-toast";

type VerifyStatus = "none" | "pending" | "verified" | "failed";
type Grade = "A" | "B" | "C" | null;
type GradeResult = { grade: Grade; confidence: number; notes: string; quality: string[] };
type Tab = "profile" | "land" | "grading";

// Simulate AI crop grading
async function analyzeImage(file: File): Promise<{ ok: boolean; result?: GradeResult; error?: string }> {
  if (file.size < 20 * 1024) {
    return { ok: false, error: "Image appears too small or blurry. Please upload a clearer photo (min 20KB)." };
  }
  await new Promise((r) => setTimeout(r, 2500));
  const r = Math.random();
  if (r > 0.65) return { ok: true, result: { grade: "A", confidence: 87 + Math.floor(r * 10), notes: "Excellent quality. Uniform color, no visible damage, freshly harvested.", quality: ["Fresh appearance", "Uniform sizing", "Good coloration", "No pest damage", "Market-ready"] } };
  if (r > 0.3) return { ok: true, result: { grade: "B", confidence: 72 + Math.floor(r * 15), notes: "Good quality with minor imperfections. Suitable for most buyers.", quality: ["Acceptable freshness", "Minor size variation", "Slight blemishes", "Still market-worthy"] } };
  return { ok: true, result: { grade: "C", confidence: 58 + Math.floor(r * 15), notes: "Below average quality. Significant defects observed. Price accordingly.", quality: ["Visible damage", "Irregular sizing", "Color variation", "Recommend local sale"] } };
}

const TABS: { key: Tab; label: string; icon: React.ReactNode }[] = [
  { key: "profile", label: "My Profile", icon: <User className="w-4 h-4" /> },
  { key: "land", label: "Land Verification", icon: <Shield className="w-4 h-4" /> },
  { key: "grading", label: "AI Crop Grading", icon: <Zap className="w-4 h-4" /> },
];

export default function FarmerProfile() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const landFileRef = useRef<HTMLInputElement>(null);
  const cropFileRef = useRef<HTMLInputElement>(null);
  const [activeTab, setActiveTab] = useState<Tab>("profile");

  // Profile state
  const [profile, setProfile] = useState({ name: "", location: "", village: "", state: "", landSize: "", bio: "", crops: "" });

  // Land verification state
  const [verifyStatus, setVerifyStatus] = useState<VerifyStatus>("none");
  const [verifying, setVerifying] = useState(false);
  const [docName, setDocName] = useState("");

  // AI Grading state
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [gradeResult, setGradeResult] = useState<GradeResult | null>(null);
  const [grading, setGrading] = useState(false);
  const [gradeError, setGradeError] = useState("");

  useEffect(() => {
    if (!isLoading && (!user || user.role !== "farmer")) router.push("/login?role=farmer");
  }, [user, isLoading, router]);

  useEffect(() => {
    if (user) {
      const p = DEMO_FARMER_PROFILES.find((fp) => fp.userId === "farmer_1");
      setProfile({
        name: user.name,
        location: user.location || "",
        village: p?.village || "",
        state: p?.state || "",
        landSize: p?.landSize || "",
        bio: p?.bio || "",
        crops: p?.crops.join(", ") || "",
      });
      setVerifyStatus(p?.landVerified || "none");
    }
  }, [user]);

  // Land document upload handler
  const handleLandUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { toast.error("File too large. Max 5MB."); return; }
    setDocName(file.name);
    setVerifying(true);
    setVerifyStatus("pending");
    toast("AI is analyzing your land document...", { icon: "🔍" });
    await new Promise((r) => setTimeout(r, 3000));
    const success = Math.random() > 0.15;
    setVerifyStatus(success ? "verified" : "failed");
    setVerifying(false);
    if (success) toast.success("Land document verified successfully! ✅");
    else toast.error("Verification failed. Upload a clearer document.");
  };

  // AI crop image analysis handler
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

  const handleSave = () => toast.success("Profile updated successfully!");

  if (!user) return null;

  const verifyConfig: Record<VerifyStatus, { label: string; icon: React.ReactNode; color: string; bg: string }> = {
    none: { label: "Not Uploaded Yet", icon: <Upload className="w-5 h-5" />, color: "text-gray-600", bg: "bg-gray-100" },
    pending: { label: "AI Verifying...", icon: <Clock className="w-5 h-5 animate-spin" />, color: "text-amber-700", bg: "bg-amber-100" },
    verified: { label: "Verified ✓", icon: <CheckCircle className="w-5 h-5" />, color: "text-green-700", bg: "bg-green-100" },
    failed: { label: "Verification Failed", icon: <XCircle className="w-5 h-5" />, color: "text-red-700", bg: "bg-red-100" },
  };
  const vs = verifyConfig[verifyStatus];

  const gradeColor = (g: Grade) => g === "A" ? "border-green-400 bg-green-50" : g === "B" ? "border-yellow-400 bg-yellow-50" : "border-red-400 bg-red-50";
  const gradeTextColor = (g: Grade) => g === "A" ? "text-green-700" : g === "B" ? "text-yellow-700" : "text-red-700";

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        {/* Page header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">My Profile & Tools</h1>
          <p className="text-gray-500 text-sm mt-0.5">Manage your profile, verify land documents, and grade your crops with AI</p>
        </div>

        {/* Tabs */}
        <div className="flex bg-gray-100 rounded-2xl p-1.5 mb-6 gap-1">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-semibold transition-all ${
                activeTab === tab.key
                  ? "bg-white text-green-800 shadow-md"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab.icon}
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* ======================== TAB: PROFILE ======================== */}
        {activeTab === "profile" && (
          <div className="grid md:grid-cols-3 gap-6">
            {/* Avatar card */}
            <div className="space-y-4">
              <div className="bg-white rounded-2xl border border-gray-100 p-6 text-center">
                <div className="relative inline-block mb-4">
                  <div className="w-24 h-24 rounded-full bg-green-gradient flex items-center justify-center mx-auto text-4xl font-bold text-white shadow-lg">
                    {user.name.charAt(0)}
                  </div>
                  <button className="absolute bottom-0 right-0 w-8 h-8 bg-white rounded-full border-2 border-gray-100 flex items-center justify-center hover:bg-gray-50 shadow-sm">
                    <Camera className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
                <h2 className="font-bold text-gray-900 text-lg">{user.name}</h2>
                <p className="text-green-700 text-sm font-medium">🌾 Farmer</p>
                <p className="text-gray-500 text-sm mt-1">{user.location}</p>
                <div className="mt-3 flex justify-center">
                  {verifyStatus === "verified" ? (
                    <span className="flex items-center gap-1 px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-bold border border-green-200">
                      <CheckCircle className="w-3 h-3" /> Land Verified
                    </span>
                  ) : (
                    <button onClick={() => setActiveTab("land")} className="text-xs text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200 hover:bg-blue-100 transition-colors">
                      + Verify Land
                    </button>
                  )}
                </div>
              </div>

              {/* Quick links */}
              <div className="bg-white rounded-2xl border border-gray-100 p-4 space-y-2">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Quick Access</p>
                <button onClick={() => setActiveTab("land")}
                  className="w-full flex items-center gap-3 p-3 rounded-xl text-sm font-medium text-gray-700 hover:bg-blue-50 hover:text-blue-800 transition-colors group">
                  <Shield className="w-4 h-4 text-blue-600" />
                  Land Verification
                  <span className={`ml-auto text-xs font-bold ${vs.color}`}>{vs.label.split(" ")[0]}</span>
                </button>
                <button onClick={() => setActiveTab("grading")}
                  className="w-full flex items-center gap-3 p-3 rounded-xl text-sm font-medium text-gray-700 hover:bg-green-50 hover:text-green-800 transition-colors">
                  <Zap className="w-4 h-4 text-green-600" />
                  AI Crop Grading
                  <span className="ml-auto text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">Auto</span>
                </button>
              </div>
            </div>

            {/* Profile form */}
            <div className="md:col-span-2 bg-white rounded-2xl border border-gray-100 p-6">
              <h3 className="font-bold text-gray-900 mb-5 flex items-center gap-2">
                <Sprout className="w-5 h-5 text-green-700" /> Basic Details
              </h3>
              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5">Full Name</label>
                  <input value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 text-sm" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5">Phone</label>
                  <input value={user.phone} readOnly className="w-full px-4 py-3 border border-gray-100 rounded-xl bg-gray-50 text-sm text-gray-500" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5 flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />Village</label>
                  <input value={profile.village} onChange={(e) => setProfile({ ...profile, village: e.target.value })}
                    placeholder="Your village name"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 text-sm" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5">State</label>
                  <select value={profile.state} onChange={(e) => setProfile({ ...profile, state: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 text-sm bg-white">
                    <option value="">Select State</option>
                    {["Maharashtra", "Punjab", "Uttar Pradesh", "Madhya Pradesh", "Rajasthan", "Gujarat", "Karnataka", "Tamil Nadu", "Andhra Pradesh", "Telangana", "West Bengal", "Bihar"].map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5 flex items-center gap-1"><Scaling className="w-3.5 h-3.5" />Land Size (acres)</label>
                  <input type="number" value={profile.landSize} onChange={(e) => setProfile({ ...profile, landSize: e.target.value })}
                    placeholder="e.g. 5"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 text-sm" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5 flex items-center gap-1"><Leaf className="w-3.5 h-3.5" />Crops Grown</label>
                  <input value={profile.crops} onChange={(e) => setProfile({ ...profile, crops: e.target.value })}
                    placeholder="tomatoes, wheat, rice (comma separated)"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 text-sm" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1.5">About Your Farm</label>
                <textarea value={profile.bio} onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                  placeholder="Tell buyers about your farming practices, certifications, etc."
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 text-sm resize-none" />
              </div>
              <button onClick={handleSave}
                className="mt-5 flex items-center gap-2 bg-green-gradient text-white px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition-all shadow-lg shadow-green-200">
                <Save className="w-4 h-4" /> Save Profile
              </button>
            </div>
          </div>
        )}

        {/* ======================== TAB: LAND VERIFICATION ======================== */}
        {activeTab === "land" && (
          <div className="grid md:grid-cols-2 gap-6">
            {/* Status + upload */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center">
                  <Shield className="w-7 h-7 text-blue-700" />
                </div>
                <div>
                  <h2 className="font-bold text-gray-900 text-lg">Land Verification</h2>
                  <p className="text-gray-500 text-sm">AI-powered document analysis</p>
                </div>
              </div>

              {/* Current status */}
              <div className={`flex items-center gap-3 px-4 py-3 rounded-xl ${vs.bg} mb-6`}>
                <span className={vs.color}>{vs.icon}</span>
                <div>
                  <p className={`font-bold text-sm ${vs.color}`}>{vs.label}</p>
                  {verifyStatus === "verified" && <p className="text-green-600 text-xs">Your land ownership is confirmed</p>}
                  {verifyStatus === "failed" && <p className="text-red-600 text-xs">Try uploading a clearer document</p>}
                </div>
              </div>

              {docName && <p className="text-xs text-gray-500 mb-4 flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-xl">📄 {docName}</p>}

              <div className="space-y-3">
                <input ref={landFileRef} type="file" accept=".pdf,.jpg,.jpeg,.png" className="hidden" onChange={handleLandUpload} />
                <button
                  onClick={() => landFileRef.current?.click()}
                  disabled={verifying}
                  className="w-full flex items-center justify-center gap-2 border-2 border-dashed border-blue-300 text-blue-700 py-4 rounded-xl hover:bg-blue-50 transition-colors font-medium disabled:opacity-50 bg-white">
                  <Upload className="w-5 h-5" />
                  {verifying ? "AI is verifying your document..." : "Upload Land Document"}
                </button>
                {verifying && (
                  <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl border border-blue-100">
                    <div className="w-6 h-6 border-2 border-blue-400 border-t-transparent rounded-full animate-spin flex-shrink-0"></div>
                    <div>
                      <p className="text-sm font-medium text-blue-800">AI model analyzing document...</p>
                      <p className="text-xs text-blue-600">This usually takes 10-15 seconds</p>
                    </div>
                  </div>
                )}
                {verifyStatus === "verified" && (
                  <div className="flex items-center gap-2 p-3 bg-green-50 rounded-xl border border-green-200">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <p className="text-sm text-green-800 font-medium">Verified badge shown to all buyers on your listings</p>
                  </div>
                )}
              </div>
            </div>

            {/* How it works */}
            <div className="space-y-4">
              <div className="bg-white rounded-2xl border border-gray-100 p-6">
                <h3 className="font-bold text-gray-900 mb-4">How Land Verification Works</h3>
                <div className="space-y-4">
                  {[
                    { step: "1", title: "Upload Document", desc: "Upload your Khasra, 7-12 extract, or any government-issued land ownership record (PDF/JPG/PNG, max 5MB).", icon: "📋" },
                    { step: "2", title: "AI Analysis", desc: "Our AI system cross-references your document against government land databases and checks for authenticity markers.", icon: "🤖" },
                    { step: "3", title: "Get Verified", desc: "Once verified, a trust badge appears on all your listings, increasing buyer confidence and improving sales by up to 40%.", icon: "✅" },
                  ].map((item) => (
                    <div key={item.step} className="flex gap-4">
                      <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-xl flex-shrink-0">{item.icon}</div>
                      <div>
                        <p className="font-semibold text-gray-900 text-sm">{item.title}</p>
                        <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">
                <p className="text-sm font-semibold text-blue-900 mb-1">Accepted Documents</p>
                <ul className="text-xs text-blue-700 space-y-1">
                  {["Khasra / Khatauni (Uttar Pradesh)", "7-12 Extract (Maharashtra)", "ROR - Record of Rights", "Jamabandi (Punjab/Haryana)", "Patta / Adangal (South India)", "Any govt-issued land certificate"].map((d) => (
                    <li key={d} className="flex items-center gap-1.5"><span className="text-blue-400">•</span> {d}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* ======================== TAB: AI CROP GRADING ======================== */}
        {activeTab === "grading" && (
          <div className="grid md:grid-cols-2 gap-6">
            {/* Image upload + result */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center">
                  <Zap className="w-7 h-7 text-green-700" />
                </div>
                <div>
                  <h2 className="font-bold text-gray-900 text-lg">AI Crop Grading</h2>
                  <p className="text-gray-500 text-sm">Instant quality assessment</p>
                </div>
              </div>

              {/* Drop zone */}
              <div
                onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) handleCropImage(f); }}
                onDragOver={(e) => e.preventDefault()}
                onClick={() => cropFileRef.current?.click()}
                className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center cursor-pointer hover:border-green-400 hover:bg-green-50 transition-all mb-4">
                {imagePreview ? (
                  <div className="relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={imagePreview} alt="Crop preview" className="w-full h-48 object-cover rounded-xl" />
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); setImagePreview(null); setImageFile(null); setGradeResult(null); setGradeError(""); }}
                      className="absolute top-2 right-2 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-gray-100">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <>
                    <ImagePlus className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-sm font-semibold text-gray-700">Drop your crop photo here</p>
                    <p className="text-xs text-gray-400 mt-1">or click to browse &bull; JPG/PNG &bull; Clear photo required</p>
                  </>
                )}
              </div>
              <input ref={cropFileRef} type="file" accept="image/*" className="hidden"
                onChange={(e) => { const f = e.target.files?.[0]; if (f) handleCropImage(f); }} />

              {/* Loading state */}
              {grading && (
                <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-xl border border-blue-100 mb-4">
                  <div className="w-8 h-8 border-2 border-blue-400 border-t-transparent rounded-full animate-spin flex-shrink-0"></div>
                  <div>
                    <p className="text-sm font-semibold text-blue-800">AI model analyzing crop quality...</p>
                    <p className="text-xs text-blue-600 mt-0.5">Checking color, size, freshness & defects</p>
                  </div>
                </div>
              )}

              {/* Error */}
              {gradeError && (
                <div className="flex items-center gap-3 p-4 bg-red-50 rounded-xl border border-red-200 mb-4">
                  <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-red-800">Image Quality Issue</p>
                    <p className="text-xs text-red-600 mt-0.5">{gradeError}</p>
                  </div>
                </div>
              )}

              {/* Grade result */}
              {gradeResult && (
                <div className={`p-5 rounded-xl border-2 ${gradeColor(gradeResult.grade)}`}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`text-4xl font-extrabold ${gradeTextColor(gradeResult.grade)}`}>
                        {gradeResult.grade}
                      </div>
                      <div>
                        <p className={`font-bold text-lg ${gradeTextColor(gradeResult.grade)}`}>Grade {gradeResult.grade}</p>
                        <p className={`text-sm ${gradeTextColor(gradeResult.grade)} opacity-80`}>{gradeResult.confidence}% confidence</p>
                      </div>
                    </div>
                    <CheckCircle className={`w-8 h-8 ${gradeTextColor(gradeResult.grade)}`} />
                  </div>
                  <p className="text-sm text-gray-700 mb-3 leading-relaxed">{gradeResult.notes}</p>
                  <div className="space-y-1.5">
                    {gradeResult.quality.map((q) => (
                      <div key={q} className="flex items-center gap-2 text-xs text-gray-700">
                        <span className={`w-2 h-2 rounded-full flex-shrink-0 ${gradeResult.grade === "A" ? "bg-green-500" : gradeResult.grade === "B" ? "bg-yellow-500" : "bg-red-500"}`}></span>
                        {q}
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 pt-3 border-t border-current border-opacity-20">
                    <p className={`text-xs font-semibold ${gradeTextColor(gradeResult.grade)}`}>
                      This grade will be displayed on your product listing to buyers.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* How grading works + grade guide */}
            <div className="space-y-4">
              <div className="bg-white rounded-2xl border border-gray-100 p-6">
                <h3 className="font-bold text-gray-900 mb-4">How AI Grading Works</h3>
                <div className="space-y-4">
                  {[
                    { step: "1", title: "Upload Crop Photo", desc: "Take a clear, well-lit photo of your crop. Ensure the crop is in focus with no blurriness.", icon: "📸" },
                    { step: "2", title: "AI Analysis", desc: "Our computer vision model analyzes color uniformity, size consistency, surface defects, and freshness indicators.", icon: "🤖" },
                    { step: "3", title: "Get Grade Result", desc: "Receive instant Grade A, B, or C rating with confidence score and specific quality notes.", icon: "⭐" },
                    { step: "4", title: "List Your Product", desc: "Add the product via 'Add Product' — the AI grade badge will appear on your listing for buyers to see.", icon: "📦" },
                  ].map((item) => (
                    <div key={item.step} className="flex gap-4">
                      <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center text-xl flex-shrink-0">{item.icon}</div>
                      <div>
                        <p className="font-semibold text-gray-900 text-sm">{item.title}</p>
                        <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Grade guide */}
              <div className="bg-white rounded-2xl border border-gray-100 p-5">
                <h3 className="font-bold text-gray-900 mb-3 text-sm">Grade Reference Guide</h3>
                <div className="space-y-2">
                  {[
                    { grade: "A", label: "Premium Quality", desc: "Best appearance, uniform, fresh. Commands highest price.", color: "bg-green-50 border-green-200 text-green-800" },
                    { grade: "B", label: "Good Quality", desc: "Minor blemishes, acceptable variation. Standard market price.", color: "bg-yellow-50 border-yellow-200 text-yellow-800" },
                    { grade: "C", label: "Basic Quality", desc: "Visible defects, irregular. Best for local/processing market.", color: "bg-red-50 border-red-200 text-red-800" },
                  ].map((g) => (
                    <div key={g.grade} className={`flex items-center gap-3 p-3 rounded-xl border ${g.color}`}>
                      <span className="text-lg font-extrabold w-7 text-center">{g.grade}</span>
                      <div>
                        <p className="text-xs font-bold">{g.label}</p>
                        <p className="text-xs opacity-80">{g.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
