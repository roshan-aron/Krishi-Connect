"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Sprout, ShieldCheck, TrendingUp, Users, ArrowRight, Wheat, Apple, Leaf, Star, Zap } from "lucide-react";
import Navbar from "@/components/Navbar";
import dynamic from "next/dynamic";
import { useRef } from "react";

// Dynamically import ThreeScene to prevent SSR hydration mismatch with Canvas
const ThreeScene = dynamic(() => import("@/components/ThreeScene"), { ssr: false });

const fadeUp = { hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0 } };
const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

export default function HomePage() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const yBackground = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacityHero = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-green-300 selection:text-green-900 overflow-hidden" ref={containerRef}>
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-gradient-to-b from-green-900 via-green-800 to-green-950">
        <ThreeScene />
        
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/30 pointer-events-none z-10"></div>

        <motion.div 
          style={{ y: yBackground, opacity: opacityHero }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full"
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
              <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-5 py-2 text-sm font-medium mb-8 backdrop-blur-md text-green-50 shadow-[0_0_15px_rgba(74,222,128,0.2)]">
                <Sprout className="w-4 h-4 text-green-300" /> India's Premium Farmer Marketplace
              </motion.div>
              
              <motion.h1 variants={fadeUp} className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.1] mb-6 text-white drop-shadow-lg">
                Your Crop,
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-green-300 filter drop-shadow-sm">Your Price.</span>
                <br />
                <span className="text-3xl sm:text-4xl font-medium text-green-100/90 mt-2 block">Direct from Farm to Market.</span>
              </motion.h1>
              
              <motion.p variants={fadeUp} className="text-lg text-green-50/80 mb-10 max-w-xl leading-relaxed font-light">
                Connect directly with buyers across India. Get fair prices, real-time market rates, AI crop grading, and land verification in a completely reimagined 3D experience.
              </motion.p>
              
              <motion.div variants={fadeUp} className="flex flex-wrap gap-5">
                <Link href="/signup?role=farmer" className="group relative flex items-center gap-2 bg-white text-green-900 px-8 py-4 rounded-2xl font-bold hover:bg-green-50 transition-all shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:shadow-[0_0_40px_rgba(255,255,255,0.5)] hover:-translate-y-1 overflow-hidden">
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                  <Wheat className="w-5 h-5" /> I am a Farmer
                </Link>
                <Link href="/signup?role=buyer" className="flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-2xl font-bold hover:bg-white/20 transition-all shadow-lg hover:-translate-y-1">
                  <Apple className="w-5 h-5" /> I am a Buyer
                </Link>
              </motion.div>
            </motion.div>

            {/* Glassmorphism Stats Cards */}
            <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="grid grid-cols-2 gap-5 perspective-1000">
              {[
                { label: "Farmers Registered", value: "12,000+", icon: "🌾", color: "from-green-400/20 to-green-600/20" },
                { label: "Products Listed", value: "45,000+", icon: "🥦", color: "from-emerald-400/20 to-emerald-600/20" },
                { label: "Successful Orders", value: "2.3 Lakh+", icon: "✅", color: "from-teal-400/20 to-teal-600/20" },
                { label: "States Covered", value: "22 States", icon: "🗺️", color: "from-yellow-400/20 to-yellow-600/20" },
              ].map((stat, i) => (
                <motion.div key={stat.label} variants={fadeUp} whileHover={{ scale: 1.05, rotateY: 5, rotateX: 5 }}
                  className={`bg-gradient-to-br ${stat.color} backdrop-blur-xl rounded-3xl p-6 text-center border border-white/10 shadow-2xl transition-all duration-300 ease-out`}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <div className="text-4xl mb-3 translate-z-10">{stat.icon}</div>
                  <div className="text-3xl font-black text-white tracking-tight mb-1 translate-z-10">{stat.value}</div>
                  <div className="text-green-100/70 text-sm font-medium uppercase tracking-wider translate-z-10">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }} 
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 z-20 flex flex-col items-center gap-2"
        >
          <span className="text-xs uppercase tracking-widest font-semibold">Scroll to explore</span>
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
            <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
          </div>
        </motion.div>
      </section>

      {/* Modern Features Section */}
      <section className="py-32 relative bg-white overflow-hidden">
        {/* Abstract background shapes */}
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-green-50 rounded-bl-full opacity-50 -z-10 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-yellow-50 rounded-tr-full opacity-50 -z-10 blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
            className="text-center mb-20"
          >
            <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-6 tracking-tight">Everything You Need to <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-500">Grow</span></h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg">From AI-powered crop grading to government scheme recommendations — Krishi Connect is built for the modern Indian farmer.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Zap, color: "text-amber-500", bg: "bg-amber-100/50", title: "AI Crop Grading", desc: "Upload your crop photo and get instant Grade assessment. AI detects clarity and rejects blurry images automatically." },
              { icon: ShieldCheck, color: "text-blue-500", bg: "bg-blue-100/50", title: "Land Verification", desc: "Upload Khasra/7-12 land documents for AI-powered verification. Build buyer trust with a verified badge." },
              { icon: TrendingUp, color: "text-emerald-500", bg: "bg-emerald-100/50", title: "Live Market Prices", desc: "Real-time mandi rates from across India. Track 30-day price trends for tomatoes, wheat, rice and more." },
              { icon: Users, color: "text-purple-500", bg: "bg-purple-100/50", title: "Direct Buyer Connect", desc: "Sell directly to buyers — no middlemen, no commission, full control over your price and logistics." },
              { icon: Leaf, color: "text-green-500", bg: "bg-green-100/50", title: "Government Schemes", desc: "AI matches you with PM-KISAN, PMFBY, KCC and 20+ schemes based on your land size and location." },
              { icon: Star, color: "text-rose-500", bg: "bg-rose-100/50", title: "Multi-language Support", desc: "Available in English, Hindi, Marathi, Tamil, Telugu — making it easy for all farmers across India." },
            ].map((f, i) => (
              <motion.div 
                key={f.title} 
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }}
                variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { delay: i * 0.1 } } }}
                whileHover={{ y: -10 }}
                className="group p-8 rounded-3xl bg-white border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.1)] transition-all duration-300 relative overflow-hidden"
              >
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white to-transparent opacity-50 rounded-bl-full transition-transform group-hover:scale-150`}></div>
                
                <div className={`w-14 h-14 rounded-2xl ${f.bg} flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform`}>
                  <f.icon className={`w-7 h-7 ${f.color}`} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{f.title}</h3>
                <p className="text-slate-500 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Dynamic 3D-like Categories */}
      <section className="py-32 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-black text-slate-900 tracking-tight mb-2">Explore the Harvest</h2>
              <p className="text-slate-500 text-lg">Browse fresh produce directly from verified farms.</p>
            </div>
            <Link href="/buyer/products" className="hidden sm:flex items-center gap-2 text-green-600 font-bold hover:text-green-700 transition-colors">
              View all <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>

          <div className="flex overflow-x-auto pb-12 pt-4 -mx-4 px-4 sm:mx-0 sm:px-0 gap-6 snap-x snap-mandatory hide-scrollbar">
            {[
              { emoji: "🥬", label: "Vegetables", items: "12k+ items", bg: "from-green-400 to-emerald-500", href: "/buyer/products?category=vegetables" },
              { emoji: "🍎", label: "Fruits", items: "8k+ items", bg: "from-red-400 to-rose-500", href: "/buyer/products?category=fruits" },
              { emoji: "🌾", label: "Grains", items: "15k+ items", bg: "from-amber-300 to-yellow-500", href: "/buyer/products?category=grains" },
              { emoji: "🫘", label: "Pulses", items: "5k+ items", bg: "from-orange-400 to-amber-600", href: "/buyer/products?category=pulses" },
              { emoji: "🌿", label: "Spices", items: "3k+ items", bg: "from-teal-400 to-emerald-600", href: "/buyer/products?category=others" },
            ].map((cat, i) => (
              <Link key={cat.label} href={cat.href} className="snap-center shrink-0 w-[280px]">
                <motion.div 
                  initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.03, y: -5 }}
                  className="relative h-[320px] rounded-3xl overflow-hidden group shadow-xl"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${cat.bg} opacity-90 group-hover:opacity-100 transition-opacity`}></div>
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20 mix-blend-overlay"></div>
                  
                  <div className="relative h-full flex flex-col items-center justify-center p-8 text-white z-10">
                    <motion.div 
                      className="text-8xl mb-6 filter drop-shadow-2xl"
                      whileHover={{ rotate: [0, -10, 10, -10, 0], transition: { duration: 0.5 } }}
                    >
                      {cat.emoji}
                    </motion.div>
                    <h3 className="text-2xl font-black tracking-wide mb-1">{cat.label}</h3>
                    <span className="bg-white/20 backdrop-blur-md px-4 py-1 rounded-full text-sm font-semibold border border-white/20">{cat.items}</span>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Immersive CTA */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-slate-900"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-green-950 via-slate-900 to-slate-900 opacity-80"></div>
        
        {/* Animated glowing orbs */}
        <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }} transition={{ duration: 8, repeat: Infinity }} className="absolute top-0 left-1/4 w-96 h-96 bg-green-500 rounded-full blur-[128px] mix-blend-screen opacity-30"></motion.div>
        <motion.div animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0.4, 0.2] }} transition={{ duration: 10, repeat: Infinity, delay: 1 }} className="absolute bottom-0 right-1/4 w-96 h-96 bg-yellow-500 rounded-full blur-[128px] mix-blend-screen opacity-20"></motion.div>

        <div className="max-w-4xl mx-auto text-center px-4 relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-600 mb-8 shadow-2xl shadow-green-500/30">
              <Sprout className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-5xl sm:text-6xl font-black mb-6 text-white tracking-tight">Ready to Start <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-yellow-400">Selling?</span></h2>
            <p className="text-slate-300 mb-10 text-xl font-light leading-relaxed">Join 12,000+ farmers already earning more with Krishi Connect's transparent, direct-to-market platform.</p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/signup?role=farmer"
                className="group relative inline-flex items-center justify-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-5 rounded-2xl font-bold text-lg transition-all shadow-[0_0_40px_rgba(16,185,129,0.4)] hover:shadow-[0_0_60px_rgba(16,185,129,0.6)] hover:-translate-y-1">
                Register as Farmer <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/signup?role=buyer"
                className="inline-flex items-center justify-center gap-2 bg-white/5 border border-white/10 backdrop-blur-lg text-white px-8 py-5 rounded-2xl font-bold text-lg hover:bg-white/10 transition-all hover:-translate-y-1">
                Register as Buyer
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-16 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center shadow-lg">
                  <Sprout className="w-6 h-6 text-white" />
                </div>
                <span className="text-white font-black text-2xl tracking-tight">Krishi Connect</span>
              </div>
              <p className="text-slate-400 max-w-sm text-base leading-relaxed">Empowering Indian farmers with direct market access, AI-powered tools, and transparent pricing.</p>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Platform</h4>
              <ul className="space-y-4">
                <li><Link href="/buyer/products" className="hover:text-green-400 transition-colors flex items-center gap-2"><ArrowRight className="w-3 h-3"/> Browse Products</Link></li>
                <li><Link href="/market-prices" className="hover:text-green-400 transition-colors flex items-center gap-2"><ArrowRight className="w-3 h-3"/> Market Prices</Link></li>
                <li><Link href="/schemes" className="hover:text-green-400 transition-colors flex items-center gap-2"><ArrowRight className="w-3 h-3"/> Government Schemes</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Support</h4>
              <ul className="space-y-4">
                <li className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center"><Users className="w-4 h-4"/></div> 1800-XXX-XXXX</li>
                <li className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center"><Star className="w-4 h-4"/></div> support@krishi.in</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-medium">
            <p>© 2024 Krishi Connect. Made with <span className="text-rose-500">♥</span> for Indian Farmers.</p>
            <div className="flex gap-6">
              <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
