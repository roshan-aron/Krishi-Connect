"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sprout, ShieldCheck, TrendingUp, Users, ArrowRight, Wheat, Apple, Leaf, Star, Zap } from "lucide-react";
import Navbar from "@/components/Navbar";

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };

export default function HomePage() {
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />

      {/* Hero */}
      <section className="bg-green-gradient text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-20 w-96 h-96 bg-yellow-300 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.6 }}>
              <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-2 text-sm font-medium mb-6 backdrop-blur-sm">
                <Sprout className="w-4 h-4" /> Farmer-First Marketplace — India
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
                Your Crop,
                <br />
                <span className="text-yellow-300">Your Price.</span>
                <br />
                <span className="text-2xl sm:text-3xl font-medium text-green-100">Direct from Farm to Market.</span>
              </h1>
              <p className="text-lg text-green-100 mb-8 max-w-lg leading-relaxed">
                Connect directly with buyers across India. Get fair prices, real-time market rates, AI crop grading, land verification, and government scheme benefits — all in one app.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/signup?role=farmer" className="flex items-center gap-2 bg-white text-green-800 px-6 py-3.5 rounded-xl font-semibold hover:bg-green-50 transition-all hover:scale-105 shadow-lg">
                  <Wheat className="w-5 h-5" /> I am a Farmer
                </Link>
                <Link href="/signup?role=buyer" className="flex items-center gap-2 bg-yellow-400 text-green-900 px-6 py-3.5 rounded-xl font-semibold hover:bg-yellow-300 transition-all hover:scale-105 shadow-lg">
                  <Apple className="w-5 h-5" /> I am a Buyer
                </Link>
              </div>
            </motion.div>

            {/* Stats cards */}
            <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.6, delay: 0.2 }} className="grid grid-cols-2 gap-4">
              {[
                { label: "Farmers Registered", value: "12,000+", icon: "🌾" },
                { label: "Products Listed", value: "45,000+", icon: "🥦" },
                { label: "Successful Orders", value: "2.3 Lakh+", icon: "✅" },
                { label: "States Covered", value: "22 States", icon: "🗺️" },
              ].map((stat) => (
                <div key={stat.label} className="glass rounded-2xl p-5 text-center border border-white/30">
                  <div className="text-3xl mb-2">{stat.icon}</div>
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-green-200 text-sm">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Everything You Need to Grow</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">From AI-powered crop grading to government scheme recommendations — Krishi Connect is built for Indian farmers.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Zap, color: "bg-green-100 text-green-700", title: "AI Crop Grading", desc: "Upload your crop photo and get instant Grade A/B/C quality assessment. AI detects clarity and rejects blurry images automatically." },
              { icon: ShieldCheck, color: "bg-blue-100 text-blue-700", title: "Land Verification", desc: "Upload Khasra/7-12 land documents for AI-powered verification. Build buyer trust with a verified badge on your profile." },
              { icon: TrendingUp, color: "bg-purple-100 text-purple-700", title: "Live Market Prices", desc: "Real-time mandi rates from across India. Track 30-day price trends for tomatoes, wheat, rice and 50+ commodities." },
              { icon: Users, color: "bg-orange-100 text-orange-700", title: "Direct Buyer Connect", desc: "Sell directly to buyers — no middlemen, no commission, full control over your price." },
              { icon: Leaf, color: "bg-emerald-100 text-emerald-700", title: "Government Schemes", desc: "AI matches you with PM-KISAN, PMFBY, KCC and 20+ schemes based on your land size, location and crops." },
              { icon: Star, color: "bg-yellow-100 text-yellow-700", title: "Multi-language Support", desc: "Available in English, Hindi, Marathi, Tamil, Telugu — making it easy for all farmers across India." },
            ].map((f) => (
              <motion.div key={f.title} initial="hidden" whileInView="visible" variants={fadeUp} viewport={{ once: true }}
                className="p-6 rounded-2xl border border-gray-100 hover:shadow-lg transition-all hover:-translate-y-1 group">
                <div className={`w-12 h-12 rounded-xl ${f.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <f.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-green-pale">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "1", title: "Register & Verify", desc: "Sign up as a Farmer or Buyer. Farmers upload land documents for AI verification.", emoji: "📋" },
              { step: "2", title: "List Products", desc: "Add your crops with photos. Our AI grades quality automatically as Grade A, B, or C.", emoji: "🤖" },
              { step: "3", title: "Sell Directly", desc: "Buyers discover your products, pay via UPI/Card/Net Banking. Zero commission.", emoji: "💰" },
            ].map((s) => (
              <div key={s.step} className="text-center">
                <div className="w-16 h-16 rounded-full bg-green-gradient flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4 shadow-lg">
                  {s.step}
                </div>
                <div className="text-4xl mb-3">{s.emoji}</div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">{s.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Shop by Category</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { emoji: "🥬", label: "Vegetables", href: "/buyer/products?category=vegetables" },
              { emoji: "🍎", label: "Fruits", href: "/buyer/products?category=fruits" },
              { emoji: "🌾", label: "Grains", href: "/buyer/products?category=grains" },
              { emoji: "🫘", label: "Pulses", href: "/buyer/products?category=pulses" },
              { emoji: "🌿", label: "Others", href: "/buyer/products?category=others" },
            ].map((cat) => (
              <Link key={cat.label} href={cat.href}
                className="flex flex-col items-center gap-3 p-6 bg-white rounded-2xl w-36 hover:shadow-lg transition-all hover:-translate-y-1 border border-gray-100 group">
                <span className="text-4xl group-hover:scale-110 transition-transform">{cat.emoji}</span>
                <span className="font-semibold text-gray-800 text-sm">{cat.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-earth-gradient text-white py-16">
        <div className="max-w-3xl mx-auto text-center px-4">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to Start Selling?</h2>
          <p className="text-amber-100 mb-8 text-lg">Join 12,000+ farmers already earning more with Krishi Connect.</p>
          <Link href="/signup?role=farmer"
            className="inline-flex items-center gap-2 bg-white text-amber-900 px-8 py-4 rounded-xl font-bold text-lg hover:bg-amber-50 transition-all hover:scale-105 shadow-xl">
            Register as Farmer <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-between gap-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-lg bg-green-gradient flex items-center justify-center">
                  <Sprout className="w-4 h-4 text-white" />
                </div>
                <span className="text-white font-bold">Krishi Connect</span>
              </div>
              <p className="text-sm max-w-xs">Empowering Indian farmers with direct market access and AI-powered tools.</p>
            </div>
            <div className="flex gap-12 flex-wrap">
              <div>
                <h4 className="text-white font-semibold mb-3 text-sm">Platform</h4>
                <ul className="space-y-2 text-sm">
                  <li><Link href="/buyer/products" className="hover:text-green-400 transition-colors">Browse Products</Link></li>
                  <li><Link href="/market-prices" className="hover:text-green-400 transition-colors">Market Prices</Link></li>
                  <li><Link href="/schemes" className="hover:text-green-400 transition-colors">Government Schemes</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-3 text-sm">Support</h4>
                <ul className="space-y-2 text-sm">
                  <li><span>1800-XXX-XXXX (Toll Free)</span></li>
                  <li><span>support@krishiconnect.in</span></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-6 text-center text-xs">
            © 2024 Krishi Connect. Made with love for Indian Farmers.
          </div>
        </div>
      </footer>
    </div>
  );
}
