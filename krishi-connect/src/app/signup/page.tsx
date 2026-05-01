"use client";
import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { Sprout, Phone, Lock, User, MapPin, Wheat, ShoppingBag, ArrowRight } from "lucide-react";
import toast from "react-hot-toast";

function SignupForm() {
  const { signup, user } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [role, setRole] = useState<"farmer" | "buyer">("farmer");
  const [form, setForm] = useState({ name: "", phone: "", email: "", location: "", password: "" });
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
    if (!form.name || !form.phone) { toast.error("Name and phone are required"); return; }
    if (form.phone.length < 10) { toast.error("Enter a valid 10-digit phone number"); return; }
    setLoading(true);
    const ok = await signup({ ...form, role });
    if (ok) {
      toast.success("Account created! Welcome to Krishi Connect!");
      router.push(role === "farmer" ? "/farmer/dashboard" : "/buyer/dashboard");
    }
    setLoading(false);
  };

  const update = (key: string, val: string) => setForm((f) => ({ ...f, [key]: val }));

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-earth-gradient flex-col justify-center p-16 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-72 h-72 bg-yellow-300 rounded-full blur-3xl"></div>
        </div>
        <div className="relative">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center">
              <Sprout className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Krishi Connect</h2>
              <p className="text-amber-200 text-sm">Create your free account</p>
            </div>
          </div>
          <h1 className="text-4xl font-extrabold mb-6 leading-tight">
            Start Your<br />Journey Today
          </h1>
          <p className="text-amber-100 text-lg leading-relaxed">
            {role === "farmer"
              ? "Register as a farmer to list your crops, get AI grading, find government schemes, and connect with buyers directly."
              : "Register as a buyer to access fresh produce directly from farmers at the best prices across India."}
          </p>
          <div className="mt-8 p-5 bg-white/15 rounded-2xl backdrop-blur-sm border border-white/20">
            <p className="text-sm font-semibold text-amber-100 mb-2">100% Free to Join</p>
            <p className="text-xs text-amber-200">No listing fees. No commission. No hidden charges.</p>
          </div>
        </div>
      </div>

      {/* Right form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-9 h-9 rounded-xl bg-green-gradient flex items-center justify-center">
              <Sprout className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl text-green-800">Krishi Connect</span>
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mb-2">Create Account</h2>
          <p className="text-gray-500 mb-8">Join for free — no commission, no hidden fees</p>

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
              <label className="text-sm font-medium text-gray-700 block mb-1.5">Full Name *</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input id="signup-name" type="text" value={form.name} onChange={(e) => update("name", e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 bg-white text-sm" />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">Phone Number *</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input id="signup-phone" type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)}
                  placeholder="10-digit mobile number" maxLength={10}
                  className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 bg-white text-sm" />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">Location (Village / City) *</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input id="signup-location" type="text" value={form.location} onChange={(e) => update("location", e.target.value)}
                  placeholder="e.g. Nashik, Maharashtra"
                  className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 bg-white text-sm" />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">Password *</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input id="signup-password" type="password" value={form.password} onChange={(e) => update("password", e.target.value)}
                  placeholder="Create a strong password"
                  className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400 bg-white text-sm" />
              </div>
            </div>

            <button id="signup-submit" type="submit" disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-green-gradient text-white py-3.5 rounded-xl font-semibold hover:opacity-90 transition-all disabled:opacity-60 shadow-lg shadow-green-200">
              {loading ? "Creating account..." : <>Create Account <ArrowRight className="w-4 h-4" /></>}
            </button>
          </form>

          <p className="text-center text-gray-500 text-sm mt-6">
            Already have an account?{" "}
            <Link href={`/login?role=${role}`} className="text-green-700 font-semibold hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function SignupPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="text-green-700">Loading...</div></div>}>
      <SignupForm />
    </Suspense>
  );
}
