"use client";
import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import Navbar from "@/components/Navbar";
import { Package, CheckCircle, Clock, Truck, AlertCircle, MapPin, Phone, ChevronDown, ChevronUp, RefreshCw, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

interface TrackingUpdate { status: string; timestamp: string; location?: string; note?: string; }
interface Order {
  id: string; buyerId: string; buyerName: string; sellerId: string; sellerName: string;
  productId: string; productName: string; productImage: string; quantity: number; unit: string;
  unitPrice: number; total: number; status: string; paymentMethod: string; paymentId: string;
  deliveryAddress: string; estimatedDelivery: string;
  deliveryPartner: { name: string; phone: string; vehicle: string };
  trackingUpdates: TrackingUpdate[]; createdAt: string;
}

const STEPS = ["placed", "confirmed", "packed", "dispatched", "out_for_delivery", "delivered"];
const STEP_LABELS: Record<string, string> = { placed: "Order Placed", confirmed: "Confirmed", packed: "Packed", dispatched: "Dispatched", out_for_delivery: "Out for Delivery", delivered: "Delivered" };
const STEP_ICONS: Record<string, React.ElementType> = { placed: ShoppingBag, confirmed: CheckCircle, packed: Package, dispatched: Truck, out_for_delivery: MapPin, delivered: CheckCircle };
const STEP_COLORS: Record<string, string> = { placed: "text-blue-600 bg-blue-100", confirmed: "text-emerald-600 bg-emerald-100", packed: "text-purple-600 bg-purple-100", dispatched: "text-orange-600 bg-orange-100", out_for_delivery: "text-amber-600 bg-amber-100", delivered: "text-green-700 bg-green-200" };

function TrackingTimeline({ order }: { order: Order }) {
  const currentIdx = STEPS.indexOf(order.status);
  const updateMap = new Map(order.trackingUpdates.map((u) => [u.status, u]));

  return (
    <div className="relative pl-4 mt-4">
      {STEPS.map((step, idx) => {
        const done = idx <= currentIdx;
        const isCurrent = idx === currentIdx;
        const update = updateMap.get(step);
        const Icon = STEP_ICONS[step];
        return (
          <div key={step} className="relative flex gap-4 pb-6 last:pb-0">
            {idx < STEPS.length - 1 && (<div className={`absolute left-[19px] top-10 w-0.5 h-full ${done && idx < currentIdx ? "bg-green-400" : "bg-gray-200"}`} />)}
            <div className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${done ? STEP_COLORS[step] : "bg-gray-100 text-gray-400"} ${isCurrent ? "ring-4 ring-green-100 scale-110" : ""}`}>
              <Icon className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className={`font-bold text-sm ${done ? "text-gray-900" : "text-gray-400"}`}>{STEP_LABELS[step]}</p>
              {update && (
                <>
                  <p className="text-xs text-gray-500 mt-0.5">{new Date(update.timestamp).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</p>
                  {update.note && <p className="text-xs text-gray-400 mt-0.5">{update.note}</p>}
                  {update.location && <p className="text-xs text-green-600 font-medium mt-0.5 flex items-center gap-1"><MapPin className="w-3 h-3" />{update.location}</p>}
                </>
              )}
              {!update && !done && <p className="text-xs text-gray-300">Pending</p>}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function OrderCard({ order }: { order: Order }) {
  const [expanded, setExpanded] = useState(false);
  const currentIdx = STEPS.indexOf(order.status);
  const isActive = order.status !== "delivered" && order.status !== "cancelled";
  const eta = new Date(order.estimatedDelivery);
  const now = new Date();
  const daysLeft = Math.max(0, Math.ceil((eta.getTime() - now.getTime()) / 86400000));

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-all">
      <div className="p-5 cursor-pointer" onClick={() => setExpanded(!expanded)}>
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl overflow-hidden relative flex-shrink-0 bg-gray-100">
              {order.productImage ? (<Image src={order.productImage} alt={order.productName} fill className="object-cover" />) : (<div className="w-full h-full flex items-center justify-center text-2xl">📦</div>)}
            </div>
            <div>
              <h3 className="font-bold text-gray-900">{order.productName}</h3>
              <p className="text-sm text-gray-500">from {order.sellerName} • {order.quantity} {order.unit}</p>
              <p className="text-xs text-gray-400 mt-0.5">{new Date(order.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</p>
            </div>
          </div>
          <div className="text-right flex-shrink-0">
            <p className="text-xl font-bold text-green-700">₹{order.total.toLocaleString("en-IN")}</p>
            <p className="text-xs text-gray-400">{order.paymentMethod}</p>
            {expanded ? <ChevronUp className="w-4 h-4 text-gray-400 mt-1 ml-auto" /> : <ChevronDown className="w-4 h-4 text-gray-400 mt-1 ml-auto" />}
          </div>
        </div>

        {/* Mini Progress Bar */}
        <div className="flex items-center gap-1 mt-4">
          {STEPS.map((_, idx) => (
            <div key={idx} className={`h-1.5 flex-1 rounded-full transition-all ${idx <= currentIdx ? "bg-green-500" : "bg-gray-200"}`} />
          ))}
        </div>
        <div className="flex items-center justify-between mt-2">
          <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${order.status === "delivered" ? "bg-green-100 text-green-700" : order.status === "cancelled" ? "bg-red-100 text-red-600" : "bg-blue-100 text-blue-700"}`}>
            {STEP_LABELS[order.status] || order.status}
          </span>
          {isActive && daysLeft > 0 && (<span className="text-xs text-gray-500">ETA: {daysLeft} day{daysLeft > 1 ? "s" : ""}</span>)}
          {order.status === "delivered" && (<span className="text-xs text-green-600 font-medium flex items-center gap-1"><CheckCircle className="w-3 h-3" /> Delivered</span>)}
        </div>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="px-5 pb-5 border-t border-gray-100 pt-4">
              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                {/* Delivery Partner */}
                {isActive && order.deliveryPartner && (
                  <div className="p-3 bg-blue-50 rounded-xl border border-blue-100">
                    <p className="text-xs font-bold text-blue-800 uppercase mb-2">Delivery Partner</p>
                    <p className="font-bold text-gray-900 text-sm">{order.deliveryPartner.name}</p>
                    <p className="text-xs text-gray-500">{order.deliveryPartner.vehicle}</p>
                    <a href={`tel:${order.deliveryPartner.phone}`} className="text-xs text-blue-700 font-medium flex items-center gap-1 mt-1"><Phone className="w-3 h-3" /> +91 {order.deliveryPartner.phone}</a>
                  </div>
                )}
                {/* Delivery Info */}
                <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                  <p className="text-xs font-bold text-gray-500 uppercase mb-2">Delivery Details</p>
                  <p className="text-sm text-gray-700 flex items-center gap-1"><MapPin className="w-3 h-3" /> {order.deliveryAddress}</p>
                  <p className="text-xs text-gray-500 mt-1">Order: {order.id}</p>
                  {order.paymentId && <p className="text-xs text-gray-500">Txn: {order.paymentId}</p>}
                </div>
              </div>
              {/* Full Timeline */}
              <TrackingTimeline order={order} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function BuyerOrders() {
  const { user, token, isLoading } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { if (!isLoading && !user) router.push("/login"); }, [user, isLoading, router]);

  const fetchOrders = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/orders?userId=${user.id}&role=buyer`, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
      const data = await res.json();
      setOrders(data.orders || []);
    } catch { setOrders([]); } finally { setLoading(false); }
  }, [user, token]);

  useEffect(() => { if (user) fetchOrders(); }, [user, fetchOrders]);

  // Auto-refresh every 10s for active orders
  useEffect(() => {
    const hasActive = orders.some((o) => o.status !== "delivered" && o.status !== "cancelled");
    if (!hasActive) return;
    const interval = setInterval(fetchOrders, 10000);
    return () => clearInterval(interval);
  }, [orders, fetchOrders]);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-black text-gray-900">My Orders</h1>
            <p className="text-gray-500 text-sm mt-0.5">Track your purchases in real-time</p>
          </div>
          <button onClick={fetchOrders} disabled={loading} className="flex items-center gap-2 text-sm text-gray-500 hover:text-green-700">
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} /> Refresh
          </button>
        </div>

        {loading ? (
          <div className="space-y-4">{[...Array(3)].map((_, i) => (<div key={i} className="bg-white rounded-2xl border border-gray-100 p-5"><div className="flex gap-4"><div className="w-14 h-14 skeleton rounded-xl" /><div className="flex-1 space-y-2"><div className="h-4 skeleton rounded w-1/2" /><div className="h-3 skeleton rounded w-1/3" /></div></div><div className="flex gap-1 mt-4">{[...Array(6)].map((_, j) => (<div key={j} className="h-1.5 flex-1 skeleton rounded-full" />))}</div></div>))}</div>
        ) : orders.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No orders yet</h3>
            <p className="text-gray-500 mb-6">Start shopping fresh produce from farmers!</p>
            <Link href="/buyer/products" className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-green-700">Browse Products</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (<OrderCard key={order.id} order={order} />))}
          </div>
        )}
      </div>
    </div>
  );
}
