"use client";
import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { Sprout, Phone, Lock, Eye, EyeOff, Wheat, ShoppingBag, ArrowRight, ShieldCheck, Zap, TrendingUp } from "lucide-react";
import toast from "react-hot-toast";

function LoginForm() {
  const { login, user } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [role, setRole] = useState<"farmer" | "buyer">("farmer");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const r = searchParams.get("role");
    if (r === "buyer") setRole("buyer");
  }, [searchParams]);

  useEffect(() => {
    if (user) router.push(user.role === "farmer" ? "/farmer/dashboard" : "/buyer/dashboard");
  }, [user, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone) { toast.error("Enter your phone number"); return; }
    setLoading(true);
    const ok = await login(phone, password, role);
    if (ok) {
      toast.success("Welcome back!");
      router.push(role === "farmer" ? "/farmer/dashboard" : "/buyer/dashboard");
    } else {
      toast.error("Login failed. Try again.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-green-gradient flex-col justify-center p-16 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-80 h-80 bg-yellow-300 rounded-full blur-3xl"></div>
        </div>
        <div className="relative">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
              <Sprout className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Krishi Connect</h2>
              <p className="text-green-200 text-sm">India&apos;s Farmer Marketplace</p>
            </div>
          </div>
          <h1 className="text-4xl font-extrabold mb-6 leading-tight">
            Grow More,<br />Earn More
          </h1>
          <p className="text-green-100 text-lg leading-relaxed mb-8">
            Join thousands of farmers selling directly to buyers across India — no middlemen, better prices.
          </p>
          <div className="space-y-4">
            {[
              { icon: Zap, text: "AI-powered crop grading (Grade A/B/C)" },
              { icon: ShieldCheck, text: "Land document AI verification" },
              { icon: TrendingUp, text: "Live market prices across India" },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-green-400/30 flex items-center justify-center">
                  <item.icon className="w-4 h-4 text-green-200" />
                </div>
                <span className="text-green-100 text-sm">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-9 h-9 rounded-xl bg-green-gradient flex items-center justify-center">
              <Sprout className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl text-green-800">Krishi Connect</span>
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome back</h2>
          <p className="text-gray-500 mb-8">Sign in to your account</p>

          {/* Role tabs */}
          <div className="flex bg-gray-100 rounded-xl p-1 mb-6">
            {(["farmer", "buyer"] as const).map((r) => (
              <button key={r} onClick={() => setRole(r)}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                  role === r ? "bg-white shadow-md text-green-800" : "text-gray-500 hover:text-gray-700"
                }`}>
                {r === "farmer" ? <Wheat className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
                {r.charAt(0).toUpperCase() + r.slice(1)}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input id="login-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter 10-digit phone number" maxLength={10}
                  className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent bg-white text-sm transition-all" />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input id="login-password" type={showPass ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full pl-11 pr-12 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent bg-white text-sm transition-all" />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPass ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="bg-blue-50 rounded-xl p-3 text-sm text-blue-700 border border-blue-100">
              <strong>Demo:</strong> Enter any phone number and password to log in as <strong>{role}</strong>.
            </div>

            <button id="login-submit" type="submit" disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-green-gradient text-white py-3.5 rounded-xl font-semibold hover:opacity-90 transition-all disabled:opacity-60 shadow-lg shadow-green-200">
              {loading ? "Signing in..." : <>Sign In <ArrowRight className="w-4 h-4" /></>}
            </button>
          </form>

          <p className="text-center text-gray-500 text-sm mt-6">
            Don&apos;t have an account?{" "}
            <Link href={`/signup?role=${role}`} className="text-green-700 font-semibold hover:underline">
              Sign up free
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="text-green-700">Loading...</div></div>}>
      <LoginForm />
    </Suspense>
  );
}
