import type { Metadata } from "next";
import { Poppins, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/lib/auth-context";
import { LangProvider } from "@/lib/lang-context";
import { Toaster } from "react-hot-toast";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const notoSans = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600"],
  variable: "--font-noto",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Krishi Connect — Connecting Farmers to Markets",
  description: "A direct farmer-to-buyer marketplace for agricultural products in India. Get fresh produce at fair prices, directly from the farm.",
  keywords: ["krishi", "farming", "agriculture", "india", "buy vegetables", "farm fresh", "farmer marketplace"],
  authors: [{ name: "Krishi Connect Team" }],
  openGraph: {
    title: "Krishi Connect",
    description: "Buy directly from Indian farmers — fresh, fair, local.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${notoSans.variable}`}>
      <body className="font-poppins bg-gray-50 text-gray-900 antialiased">
        <LangProvider>
          <AuthProvider>
            {children}
            <Toaster
              position="top-right"
              toastOptions={{
                style: {
                  background: "#1a5c38",
                  color: "#fff",
                  borderRadius: "12px",
                  fontFamily: "var(--font-poppins)",
                },
                success: { iconTheme: { primary: "#86efac", secondary: "#1a5c38" } },
                error: { style: { background: "#991b1b", color: "#fff" } },
              }}
            />
          </AuthProvider>
        </LangProvider>
      </body>
    </html>
  );
}
