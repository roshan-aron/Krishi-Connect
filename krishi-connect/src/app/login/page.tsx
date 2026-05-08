"use client";
import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { useLang } from "@/lib/lang-context";
import { t } from "@/lib/i18n";
import { motion, AnimatePresence } from "framer-motion";
import { Sprout, Phone, Lock, Eye, EyeOff, Wheat, ShoppingBag, ArrowRight, ShieldCheck, Zap, TrendingUp, AlertCircle } from "lucide-react";
import toast from "react-hot-toast";

const fadeUp = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } };

function LoginForm() {
  const { login, user } = useAuth();
  const { lang } = useLang();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [role, setRole] = useState<"farmer" | "buyer">("farmer");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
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
    if (!phone || phone.length < 10) {
      setError("Enter a valid 10-digit phone number.");
      return;
    }
    if (!password) {
      setError("Password is required.");
      return;
    }
    setLoading(true);
    const result = await login(phone, password, role);
    if (result.ok) {
      toast.success(`Welcome back! Logging you in...`);
      router.push(role === "farmer" ? "/farmer/dashboard" : "/buyer/dashboard");
    } else {
      setError(result.error || "Login failed. Please try again.");
      toast.error(result.error || "Login failed.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex bg-white">
      {/* Left decorative panel */}
      <div className="hidden lg:flex lg:w-1/2 relative flex-col justify-center p-16 text-white overflow-hidden bg-gradient-to-br from-green-700 via-green-600 to-emerald-700">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-80 h-80 bg-yellow-300/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.5 }} className="flex items-center gap-3 mb-14">
            <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-lg">
              <Sprout className="w-7 h-7 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-black">{t(lang, "appName")}</h2>
              <p className="text-green-200 text-sm">{t(lang, "tagline")}</p>
            </div>
          </motion.div>
          <motion.h1 initial="hidden" animate="visible" variants={fadeUp} transition={{ delay: 0.1 }} className="text-5xl font-black leading-tight mb-5">
            Grow More,<br /><span className="text-yellow-300">Earn More</span>
          </motion.h1>
          <motion.p initial="hidden" animate="visible" variants={fadeUp} transition={{ delay: 0.2 }} className="text-green-100 text-lg leading-relaxed mb-10">
            Join thousands of farmers selling directly to buyers across India — no middlemen, better prices.
          </motion.p>
          <div className="space-y-4">
            {[
              { icon: Zap, text: "AI Crop Grading — instant Grade A/B/C" },
              { icon: ShieldCheck, text: "Land document verification" },
              { icon: TrendingUp, text: "Live mandi market prices" },
            ].map((item, i) => (
              <motion.div key={item.text} initial="hidden" animate="visible" variants={fadeUp} transition={{ delay: 0.3 + i * 0.1 }} className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center flex-shrink-0 border border-white/20">
                  <item.icon className="w-5 h-5 text-green-100" />
                </div>
                <span className="text-green-100 text-sm font-medium">{item.text}</span>
              </motion.div>
            ))}
          </div>

          {/* Quick credentials hint */}
          <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ delay: 0.7 }} className="mt-10 p-4 bg-white/10 rounded-2xl border border-white/20 backdrop-blur-sm">
            <p className="text-green-100 text-xs font-semibold mb-2 uppercase tracking-wider">Pre-seeded Accounts</p>
            <p className="text-white text-sm font-mono">Farmer: 9876543210 / password123</p>
            <p className="text-white text-sm font-mono">Buyer: 9988776655 / password123</p>
          </motion.div>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center p-6 bg-gray-50">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.5, delay: 0.1 }} className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 mb-10">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-md">
              <Sprout className="w-6 h-6 text-white" />
            </div>
            <span className="font-black text-xl text-green-800">{t(lang, "appName")}</span>
          </div>

          <h2 className="text-3xl font-black text-gray-900 mb-1">Welcome back</h2>
          <p className="text-gray-500 mb-8">Sign in to your account to continue</p>

          {/* Role Tabs */}
          <div className="flex bg-gray-100 rounded-2xl p-1.5 mb-7 gap-1">
            {(["farmer", "buyer"] as const).map((r) => (
              <button key={r} onClick={() => { setRole(r); setError(""); }} className="relative flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold z-10">
                <AnimatePresence>
                  {role === r && (
                    <motion.div layoutId="loginRoleTab" className="absolute inset-0 bg-white rounded-xl shadow-md" transition={{ type: "spring", bounce: 0.25, duration: 0.4 }} />
                  )}
                </AnimatePresence>
                <span className="relative z-10 flex items-center gap-2" style={{ color: role === r ? "#166534" : "#6b7280" }}>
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

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-1.5">Phone Number</label>
              <div className="relative group">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-green-500 transition-colors" />
                <input id="login-phone" type="tel" value={phone} onChange={(e) => { setPhone(e.target.value); setError(""); }}
                  placeholder="Enter 10-digit mobile number" maxLength={10}
                  className="w-full pl-11 pr-4 py-3.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent bg-white text-sm transition-all shadow-sm" />
              </div>
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-1.5">Password</label>
              <div className="relative group">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-green-500 transition-colors" />
                <input id="login-password" type={showPass ? "text" : "password"} value={password} onChange={(e) => { setPassword(e.target.value); setError(""); }}
                  placeholder="Enter your password"
                  className="w-full pl-11 pr-12 py-3.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent bg-white text-sm transition-all shadow-sm" />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors">
                  {showPass ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <motion.button id="login-submit" type="submit" disabled={loading}
              whileHover={{ scale: loading ? 1 : 1.01 }} whileTap={{ scale: 0.98 }}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white py-4 rounded-xl font-bold hover:from-green-500 hover:to-emerald-500 transition-all disabled:opacity-60 shadow-lg shadow-green-200">
              {loading ? <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" /> : <>{t(lang, "login")} <ArrowRight className="w-5 h-5" /></>}
            </motion.button>
          </form>

          <p className="text-center text-gray-500 text-sm mt-7">
            Don&apos;t have an account?{" "}
            <Link href={`/signup?role=${role}`} className="text-green-700 font-bold hover:text-green-600 transition-colors">{t(lang, "signup")} free</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white flex items-center justify-center"><div className="w-10 h-10 border-4 border-green-200 border-t-green-500 rounded-full animate-spin" /></div>}>
      <LoginForm />
    </Suspense>
  );
}
