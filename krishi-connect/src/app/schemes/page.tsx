"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import { DEMO_SCHEMES, Scheme } from "@/lib/db";
import { useAuth } from "@/lib/auth-context";
import { FileText, Sparkles, ExternalLink, ChevronDown, ChevronUp, MapPin, Scaling, Sprout, Send } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type Category = "all" | "subsidy" | "insurance" | "loan" | "training" | "market";
const CATEGORY_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
  subsidy: { label: "Subsidy", color: "text-green-700", bg: "bg-green-100" },
  insurance: { label: "Insurance", color: "text-blue-700", bg: "bg-blue-100" },
  loan: { label: "Loan/Credit", color: "text-purple-700", bg: "bg-purple-100" },
  training: { label: "Training", color: "text-orange-700", bg: "bg-orange-100" },
  market: { label: "Market Access", color: "text-teal-700", bg: "bg-teal-100" },
};

function SchemeCard({ scheme }: { scheme: Scheme & { relevanceScore?: number } }) {
  const [open, setOpen] = useState(false);
  const cat = CATEGORY_CONFIG[scheme.category] || { label: scheme.category, color: "text-gray-700", bg: "bg-gray-100" };

  return (
    <motion.div layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-md transition-all">
      <div className="p-5">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${cat.bg} ${cat.color}`}>{cat.label}</span>
              {(scheme as Scheme & { relevanceScore?: number }).relevanceScore !== undefined && (scheme as Scheme & { relevanceScore?: number }).relevanceScore! > 3 && (
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-800 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Recommended for you
                </span>
              )}
            </div>
            <h3 className="font-bold text-gray-900 leading-tight">{scheme.name}</h3>
            <p className="text-sm text-green-700 font-medium mt-0.5">{scheme.nameHi}</p>
          </div>
          <div className="text-right flex-shrink-0">
            <p className="font-bold text-green-700 text-sm">{scheme.benefit}</p>
          </div>
        </div>
        <p className="text-sm text-gray-600 leading-relaxed line-clamp-2">{scheme.description}</p>

        <div className="flex items-center justify-between mt-4">
          <button onClick={() => setOpen(!open)}
            className="flex items-center gap-1.5 text-sm text-green-700 font-medium hover:underline">
            {open ? <><ChevronUp className="w-4 h-4" />Less info</> : <><ChevronDown className="w-4 h-4" />More info</>}
          </button>
          <a href={scheme.link} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-4 py-2 bg-green-gradient text-white rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity">
            Apply Now <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="border-t border-gray-100 px-5 pb-5 pt-4 bg-gray-50 overflow-hidden">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Eligibility</p>
                <ul className="space-y-1">
                  {scheme.eligibility.map((e) => (
                    <li key={e} className="text-sm text-gray-700 flex items-start gap-2">
                      <span className="text-green-500 mt-0.5">✓</span> {e}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Applicable Crops</p>
                <div className="flex flex-wrap gap-2">
                  {scheme.crops.map((c) => (
                    <span key={c} className="px-2.5 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium capitalize">{c}</span>
                  ))}
                </div>
                {scheme.states[0] !== "all" && (
                  <div className="mt-3">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">States</p>
                    <div className="flex flex-wrap gap-2">
                      {scheme.states.map((s) => <span key={s} className="px-2.5 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">{s}</span>)}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function SchemesPage() {
  const { user } = useAuth();
  const [category, setCategory] = useState<Category>("all");
  const [schemes, setSchemes] = useState<(Scheme & { relevanceScore?: number })[]>(DEMO_SCHEMES);
  const [showAI, setShowAI] = useState(false);
  const [aiForm, setAiForm] = useState({ location: user?.location || "", landSize: "", crops: "" });
  const [loading, setLoading] = useState(false);
  const [aiDone, setAiDone] = useState(false);

  const filtered = schemes.filter((s) => category === "all" || s.category === category);

  const handleAIRecommend = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const res = await fetch("/api/schemes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ location: aiForm.location, landSize: aiForm.landSize, crops: aiForm.crops.split(",").map((c) => c.trim()) }),
    });
    const data = await res.json();
    setSchemes(data.schemes);
    setLoading(false);
    setAiDone(true);
    setShowAI(false);
    setCategory("all");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <FileText className="w-7 h-7 text-green-700" /> Government Schemes
            </h1>
            <p className="text-gray-500 text-sm mt-0.5">{DEMO_SCHEMES.length} schemes available for Indian farmers</p>
          </div>
          <button onClick={() => setShowAI(!showAI)}
            className="flex items-center gap-2 bg-yellow-400 text-yellow-900 px-5 py-2.5 rounded-xl font-semibold hover:bg-yellow-300 transition-colors shadow-md">
            <Sparkles className="w-5 h-5" /> AI Recommend for Me
          </button>
        </div>

        {/* AI Recommendation form */}
        <AnimatePresence>
          {showAI && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
              className="bg-white rounded-2xl border border-yellow-200 p-6 mb-6 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-1 flex items-center gap-2"><Sparkles className="w-5 h-5 text-yellow-500" />AI Scheme Finder</h3>
              <p className="text-sm text-gray-500 mb-4">Tell us about your farm and we&apos;ll find the most relevant schemes for you.</p>
              <form onSubmit={handleAIRecommend} className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5 flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />Your State</label>
                  <select value={aiForm.location} onChange={(e) => setAiForm({ ...aiForm, location: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-400">
                    <option value="">Any State</option>
                    {["Maharashtra", "Punjab", "Uttar Pradesh", "Madhya Pradesh", "Rajasthan", "Gujarat", "Karnataka", "Tamil Nadu"].map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5 flex items-center gap-1"><Scaling className="w-3.5 h-3.5" />Land (acres)</label>
                  <input type="number" value={aiForm.landSize} onChange={(e) => setAiForm({ ...aiForm, landSize: e.target.value })}
                    placeholder="e.g. 5"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400" />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-1.5 flex items-center gap-1"><Sprout className="w-3.5 h-3.5" />Crops (comma)</label>
                  <input value={aiForm.crops} onChange={(e) => setAiForm({ ...aiForm, crops: e.target.value })}
                    placeholder="wheat, rice"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-400" />
                </div>
                <div className="sm:col-span-3">
                  <button type="submit" disabled={loading}
                    className="flex items-center gap-2 bg-green-gradient text-white px-6 py-2.5 rounded-xl font-semibold hover:opacity-90 disabled:opacity-60 transition-all">
                    <Send className="w-4 h-4" /> {loading ? "Finding schemes..." : "Find My Schemes"}
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {aiDone && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-3 mb-4 flex items-center justify-between">
            <p className="text-sm text-green-800 font-medium flex items-center gap-2">
              <Sparkles className="w-4 h-4" /> Schemes sorted by relevance to your profile
            </p>
            <button onClick={() => { setSchemes(DEMO_SCHEMES); setAiDone(false); }} className="text-xs text-green-700 underline">Reset</button>
          </div>
        )}

        {/* Category filter */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
          {[{ key: "all", label: "All Schemes" }, ...Object.entries(CATEGORY_CONFIG).map(([k, v]) => ({ key: k, label: v.label }))].map((c) => (
            <button key={c.key} onClick={() => setCategory(c.key as Category)}
              className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all ${category === c.key ? "bg-green-700 text-white shadow-sm" : "bg-white border border-gray-200 text-gray-600 hover:border-green-300"}`}>
              {c.label}
            </button>
          ))}
        </div>

        {/* Schemes list */}
        <div className="space-y-4">
          {filtered.map((scheme) => <SchemeCard key={scheme.id} scheme={scheme} />)}
        </div>
      </div>
    </div>
  );
}
