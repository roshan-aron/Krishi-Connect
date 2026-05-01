"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { useLang } from "@/lib/lang-context";
import { LANGUAGES, t } from "@/lib/i18n";
import {
  Sprout, LayoutDashboard, Package, ShoppingCart, TrendingUp,
  FileText, MessageCircle, User, LogOut, Menu, X, Bell, Globe, Plus, Zap,
} from "lucide-react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { lang, setLang } = useLang();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  // ---- FARMER LINKS: sell-side only, no buy links ----
  const farmerLinks = [
    { href: "/farmer/dashboard", label: t(lang, "dashboard"), icon: LayoutDashboard },
    { href: "/farmer/products/add", label: t(lang, "addProduct"), icon: Plus },
    { href: "/farmer/grading", label: t(lang, "cropGrading"), icon: Zap },
    { href: "/farmer/profile", label: t(lang, "profile"), icon: User },
    { href: "/market-prices", label: t(lang, "marketPrices"), icon: TrendingUp },
    { href: "/schemes", label: t(lang, "schemes"), icon: FileText },
    { href: "/chat", label: t(lang, "chat"), icon: MessageCircle },
  ];

  // ---- BUYER LINKS: buy-side only, no sell/AI grading links ----
  const buyerLinks = [
    { href: "/buyer/dashboard", label: t(lang, "dashboard"), icon: LayoutDashboard },
    { href: "/buyer/products", label: t(lang, "products"), icon: Package },
    { href: "/buyer/orders", label: t(lang, "orders"), icon: ShoppingCart },
    { href: "/market-prices", label: t(lang, "marketPrices"), icon: TrendingUp },
    { href: "/chat", label: t(lang, "chat"), icon: MessageCircle },
  ];

  const links = user?.role === "farmer" ? farmerLinks : buyerLinks;

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href={user ? (user.role === "farmer" ? "/farmer/dashboard" : "/buyer/dashboard") : "/"}
            className="flex items-center gap-2 group"
          >
            <div className="w-9 h-9 rounded-xl bg-green-gradient flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <Sprout className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-bold text-lg text-green-800 block leading-none">{t(lang, "appName")}</span>
              <span className="text-xs text-green-600 leading-none font-medium">
                {user?.role === "farmer" ? t(lang, "farmer") + " Portal" : user?.role === "buyer" ? t(lang, "buyer") + " Portal" : t(lang, "tagline")}
              </span>
            </div>
          </Link>

          {/* Desktop Nav — only shown when logged in */}
          {user && (
            <div className="hidden md:flex items-center gap-1">
              {links.map(({ href, label, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    pathname === href || pathname.startsWith(href + "/")
                      ? "bg-green-100 text-green-800"
                      : "text-gray-600 hover:bg-gray-100 hover:text-green-800"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </Link>
              ))}
            </div>
          )}

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {/* Language selector */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-100 transition-colors"
              >
                <Globe className="w-4 h-4" />
                <span className="hidden sm:inline font-medium">{LANGUAGES.find((l) => l.code === lang)?.native || "EN"}</span>
              </button>
              {langOpen && (
                <div className="absolute right-0 top-12 bg-white rounded-xl shadow-xl border border-gray-100 py-2 min-w-[140px] z-50">
                  {LANGUAGES.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => { setLang(l.code); setLangOpen(false); }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-green-50 transition-colors ${lang === l.code ? "text-green-700 font-semibold" : "text-gray-700"}`}
                    >
                      {l.native} <span className="text-gray-400 text-xs">({l.label})</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {user ? (
              <>
                <button className="relative p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors">
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>

                {/* User info pill */}
                <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-gray-100">
                  <div className={`w-8 h-8 rounded-full ${user.role === "farmer" ? "bg-green-gradient" : "bg-blue-600"} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}>
                    {user.name.charAt(0)}
                  </div>
                  <div className="hidden lg:block">
                    <p className="text-sm font-semibold text-gray-900 leading-none">{user.name}</p>
                    <p className={`text-xs capitalize font-medium ${user.role === "farmer" ? "text-green-600" : "text-blue-600"}`}>
                      {user.role}
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm text-red-600 hover:bg-red-50 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:inline">{t(lang, "logout")}</span>
                </button>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link href="/login" className="px-4 py-2 text-sm font-medium text-green-800 hover:bg-green-50 rounded-lg transition-colors">
                  {t(lang, "login")}
                </Link>
                <Link href="/signup" className="px-4 py-2 text-sm font-semibold text-white bg-green-gradient rounded-lg hover:opacity-90 transition-opacity">
                  {t(lang, "signup")}
                </Link>
              </div>
            )}

            {/* Mobile menu toggle */}
            {user && (
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && user && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 pb-4 pt-2 animate-fadeIn">
          <div className="mb-3 px-3 py-2 rounded-xl bg-gray-50">
            <p className="text-xs text-gray-500">Logged in as</p>
            <p className="font-semibold text-gray-900">{user.name} <span className={`text-xs capitalize ${user.role === "farmer" ? "text-green-600" : "text-blue-600"}`}>({user.role})</span></p>
          </div>
          {links.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium my-0.5 transition-all ${
                pathname === href ? "bg-green-100 text-green-800" : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </Link>
          ))}
          <button onClick={handleLogout} className="flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors w-full mt-2 border-t border-gray-100 pt-3">
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      )}
    </nav>
  );
}
