"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import Navbar from "@/components/Navbar";
import { DEMO_ORDERS } from "@/lib/db";
import { Package, CheckCircle, Clock, Truck, AlertCircle } from "lucide-react";

const STATUS_STEPS = ["confirmed", "dispatched", "delivered"];

function StatusTimeline({ status }: { status: string }) {
  const currentIdx = STATUS_STEPS.indexOf(status);
  return (
    <div className="flex items-center gap-2 mt-3">
      {STATUS_STEPS.map((step, idx) => (
        <div key={step} className="flex items-center gap-2">
          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
            idx <= currentIdx ? "bg-green-500 text-white" : "bg-gray-100 text-gray-400"
          }`}>
            {idx <= currentIdx ? "✓" : idx + 1}
          </div>
          <span className={`text-xs capitalize ${idx <= currentIdx ? "text-green-700 font-medium" : "text-gray-400"}`}>{step}</span>
          {idx < STATUS_STEPS.length - 1 && <div className={`h-0.5 w-8 ${idx < currentIdx ? "bg-green-400" : "bg-gray-200"}`}></div>}
        </div>
      ))}
    </div>
  );
}

export default function BuyerOrders() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) router.push("/login");
  }, [user, isLoading, router]);

  if (!user) return null;

  const myOrders = DEMO_ORDERS.filter((o) => o.buyerId === user.id || o.buyerId === "buyer_1");

  const statusIcon = (status: string) => {
    if (status === "delivered") return <CheckCircle className="w-5 h-5 text-green-600" />;
    if (status === "dispatched") return <Truck className="w-5 h-5 text-blue-600" />;
    if (status === "cancelled") return <AlertCircle className="w-5 h-5 text-red-500" />;
    return <Clock className="w-5 h-5 text-yellow-600" />;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">My Orders</h1>

        {myOrders.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No orders yet</h3>
            <p className="text-gray-500 mb-6">Start shopping fresh produce from farmers!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {myOrders.map((order) => (
              <div key={order.id} className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-md transition-all">
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center">
                      {statusIcon(order.status)}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">{order.productName}</h3>
                      <p className="text-sm text-gray-500">from {order.sellerName} • {order.quantity} units</p>
                      <p className="text-xs text-gray-400 mt-0.5">
                        {new Date(order.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-green-700">₹{order.total.toLocaleString("en-IN")}</p>
                    <p className="text-xs text-gray-400">{order.paymentMethod}</p>
                  </div>
                </div>
                {order.status !== "cancelled" && <StatusTimeline status={order.status} />}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
