"use client";
import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { useLang } from "@/lib/lang-context";
import { t } from "@/lib/i18n";
import { motion, AnimatePresence } from "framer-motion";
import { Sprout, Phone, Lock, User, Wheat, ShoppingBag, ArrowRight, CheckCircle, AlertCircle, Eye, EyeOff } from "lucide-react";
import LocationAutocomplete from "@/components/LocationAutocomplete";
import toast from "react-hot-toast";

const fadeUp = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } };

function SignupForm() {
  const { signup, user } = useAuth();
  const { lang } = useLang();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [role, setRole] = useState<"farmer" | "buyer">("farmer");
  const [form, setForm] = useState({ name: "", phone: "", email: "", location: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const r = searchParams.get("role");
    if (r === "buyer") setRole("buyer");
  }, [searchParams]);

  useEffect(() => {
    if (user) router.push(user.role === "farmer" ? "/farmer/dashboard" : "/buyer/dashboard");
  }, [user, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.name.trim()) { setError("Full name is required."); return; }
    if (!form.phone || form.phone.length < 10) { setError("Enter a valid 10-digit phone number."); return; }
    if (!form.password || form.password.length < 6) { setError("Password must be at least 6 characters."); return; }
    if (!form.location.trim()) { setError("Location is required."); return; }

    setLoading(true);
    const result = await signup({ ...form, role });
    if (result.ok) {
      toast.success(`Account created! Welcome to Krishi Connect!`);
      router.push(role === "farmer" ? "/farmer/dashboard" : "/buyer/dashboard");
    } else {
      setError(result.error || "Registration failed. Please try again.");
      toast.error(result.error || "Registration failed.");
    }
    setLoading(false);
  };

  const update = (key: string, val: string) => { setForm((f) => ({ ...f, [key]: val })); setError(""); };

  const perks = role === "farmer"
    ? ["List crops & get instant AI grading", "Land document verification badge", "Sell directly — zero commission", "Access buyers across 22 states"]
    : ["Fresh produce from verified farms", "Grade A quality guaranteed", "Best prices without middlemen", "Direct chat with farmers"];

  return (
    <div className="min-h-screen flex bg-white">
      {/* Left decorative panel */}
      <div className="hidden lg:flex lg:w-1/2 relative flex-col justify-center p-16 text-white overflow-hidden bg-gradient-to-br from-amber-500 via-orange-500 to-red-500">
        <div className="absolute inset-0">
          <div className="absolute top-10 right-10 w-72 h-72 bg-yellow-300/20 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-60 h-60 bg-red-300/20 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="flex items-center gap-3 mb-14">
            <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center shadow-lg">
              <Sprout className="w-7 h-7 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-black">{t(lang, "appName")}</h2>
              <p className="text-amber-100 text-sm">Create your free account</p>
            </div>
          </motion.div>

          <motion.h1 initial="hidden" animate="visible" variants={fadeUp} transition={{ delay: 0.1 }} className="text-5xl font-black leading-tight mb-5">
            Start Your<br />
            <AnimatePresence mode="wait">
              <motion.span key={role} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="text-yellow-200">
                {role === "farmer" ? "Farm Journey" : "Fresh Market"}
              </motion.span>
            </AnimatePresence>
          </motion.h1>

          <div className="space-y-3 mt-8">
            {perks.map((perk, i) => (
              <motion.div key={perk} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.1 }} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-4 h-4 text-yellow-200" />
                </div>
                <span className="text-amber-50 text-sm font-medium">{perk}</span>
              </motion.div>
            ))}
          </div>

          <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ delay: 0.7 }} className="mt-10 p-5 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20">
            <p className="text-sm font-bold text-amber-100">100% Free to Join</p>
            <p className="text-xs text-amber-200 mt-1">No listing fees. No commission. No hidden charges.</p>
          </motion.div>
        </div>
      </div>

      {/* Right form */}
      <div className="flex-1 flex items-center justify-center p-6 bg-gray-50 overflow-y-auto">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.5, delay: 0.1 }} className="w-full max-w-md py-8">
          <div className="lg:hidden flex items-center gap-2 mb-10">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-md">
              <Sprout className="w-6 h-6 text-white" />
            </div>
            <span className="font-black text-xl text-amber-800">{t(lang, "appName")}</span>
          </div>

          <h2 className="text-3xl font-black text-gray-900 mb-1">Create Account</h2>
          <p className="text-gray-500 mb-7">Join free — no commission, no hidden fees</p>

          {/* Role Tabs */}
          <div className="flex bg-gray-100 rounded-2xl p-1.5 mb-7 gap-1">
            {(["farmer", "buyer"] as const).map((r) => (
              <button key={r} onClick={() => { setRole(r); setError(""); }} className="relative flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold z-10">
                <AnimatePresence>
                  {role === r && (
                    <motion.div layoutId="signupRoleTab" className="absolute inset-0 bg-white rounded-xl shadow-md" transition={{ type: "spring", bounce: 0.25, duration: 0.4 }} />
                  )}
                </AnimatePresence>
                <span className="relative z-10 flex items-center gap-2" style={{ color: role === r ? "#92400e" : "#6b7280" }}>
                  {r === "farmer" ? <Wheat className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
                  {r === "farmer" ? t(lang, "farmer") : t(lang, "buyer")}
                </span>
              </button>
            ))}
          </div>

          {error && (
            <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl mb-5">
              <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
              <p className="text-sm text-red-700">{error}</p>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name */}
            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-1.5">Full Name *</label>
              <div className="relative group">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-amber-500 transition-colors" />
                <input id="signup-name" type="text" value={form.name} onChange={(e) => update("name", e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full pl-11 pr-4 py-3.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 bg-white text-sm shadow-sm" />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-1.5">Phone Number *</label>
              <div className="relative group">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-amber-500 transition-colors" />
                <input id="signup-phone" type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)}
                  placeholder="10-digit mobile number" maxLength={10}
                  className="w-full pl-11 pr-4 py-3.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 bg-white text-sm shadow-sm" />
              </div>
            </div>

            {/* Location */}
            <LocationAutocomplete
              id="signup-location"
              label="Location (Village / City / State) *"
              required
              value={form.location}
              onChange={(v) => update("location", v)}
              placeholder="e.g. Nashik, Maharashtra"
              className="shadow-sm focus:ring-amber-400"
            />

            {/* Password */}
            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-1.5">Password *</label>
              <div className="relative group">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-amber-500 transition-colors" />
                <input id="signup-password" type={showPass ? "text" : "password"} value={form.password} onChange={(e) => update("password", e.target.value)}
                  placeholder="Min. 6 characters"
                  className="w-full pl-11 pr-12 py-3.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 bg-white text-sm shadow-sm" />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors">
                  {showPass ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <motion.button id="signup-submit" type="submit" disabled={loading}
              whileHover={{ scale: loading ? 1 : 1.01 }} whileTap={{ scale: 0.98 }}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white py-4 rounded-xl font-bold hover:from-amber-400 hover:to-orange-500 transition-all disabled:opacity-60 shadow-lg shadow-amber-200 mt-1">
              {loading ? <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" /> : <>Create Account <ArrowRight className="w-5 h-5" /></>}
            </motion.button>
          </form>

          <p className="text-center text-gray-500 text-sm mt-7">
            Already have an account?{" "}
            <Link href={`/login?role=${role}`} className="text-amber-600 font-bold hover:text-amber-700 transition-colors">{t(lang, "login")}</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}

export default function SignupPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white flex items-center justify-center"><div className="w-10 h-10 border-4 border-amber-200 border-t-amber-500 rounded-full animate-spin" /></div>}>
      <SignupForm />
    </Suspense>
  );
}
