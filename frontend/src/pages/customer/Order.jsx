import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/customer/Navbar";
import { useToast } from "../../components/common/ToastProvider.jsx";

export default function Order() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [profile, setProfile] = useState({ name: "", phone: "", address: "" });
  const [customerUser, setCustomerUser] = useState(null);
  const [backendOrder, setBackendOrder] = useState(null);
  const { showToast } = useToast();

  // Simple view: no thumbnails needed for the order summary block (per design)

  // Load logged-in customer info + profile from localStorage once
  useEffect(() => {
    let mounted = true;
    try {
      const u = JSON.parse(localStorage.getItem("customerUser") || "null");
      if (mounted && u) setCustomerUser(u);
    } catch {}

    try {
      // Use email-specific profile if available
      const rawUser = JSON.parse(localStorage.getItem("customerUser") || "null");
      const email = rawUser?.email;
      const key = email ? `profile_${email}` : "profile";
      const prof = JSON.parse(localStorage.getItem(key) || "null");
      if (mounted && prof) {
        setProfile({
          name: prof.name || "",
          phone: prof.phone || "",
          address: prof.address || "",
        });
      }
    } catch {}

    return () => {
      mounted = false;
    };
  }, []);

  // Load all customer orders from backend; use them both for list and live status
  // This effect depends on the loaded profile so we only ever show this customer's orders
  useEffect(() => {
    let mounted = true;

    const fetchOrders = async () => {
      // Use phone as the unique customer identifier. If we don't have a phone yet, don't show any orders.
      const rawPhone = profile.phone?.trim() || "";
      const phone = rawPhone; // keep as string for exact comparison
      if (!phone) {
        if (mounted) {
          setOrders([]);
          setBackendOrder(null);
        }
        return;
      }

      try {
        const res = await fetch("http://localhost:7000/api/customer-orders");
        const data = await res.json();
        if (!mounted || !Array.isArray(data)) return;

        // Filter orders to only this customer's orders based solely on phone
        const filteredRaw = data.filter((o) => {
          if (!o.customerName && !o.customerPhone) return false;

          const orderPhone = String(o.customerPhone || "").trim();

          const matchPhone = phone ? orderPhone === phone : false;

          // Only match orders whose phone exactly matches this customer's phone
          return matchPhone;
        });

        // Normalize into the shape expected by the UI (id, orderStatus, total, etc.)
        const normalized = filteredRaw.map((o) => ({
          id: o._id,
          items: Array.isArray(o.items) ? o.items : [],
          total: Number(o.total) || 0,
          paymentStatus: o.paymentStatus || '',
          orderStatus: o.status || 'Pending',
          date: o.createdAt,
        }));

        setOrders(normalized);

        // Latest backend order for this customer will drive live status
        if (filteredRaw.length) {
          const latest = filteredRaw
            .slice()
            .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))[filteredRaw.length - 1];
          setBackendOrder(latest);
        } else {
          setBackendOrder(null);
        }
      } catch {
        if (mounted) {
          setOrders([]);
          setBackendOrder(null);
        }
      }
    };

    fetchOrders();

    return () => {
      mounted = false;
    };
  }, [profile.name, profile.phone]);

  // Use the most recent order (backend returns newest first) as the current one
  const latestOrder = useMemo(() => {
    if (!orders.length) return null;
    return orders[0];
  }, [orders]);

  const liveStatus = backendOrder?.status || latestOrder?.status || "Pending";
  const isCancelled =
    latestOrder?.orderStatus === "Cancelled by user" || liveStatus === "Cancelled";
  const displayStatus = isCancelled ? "Cancelled" : liveStatus;

  // Any order that is not the current one (including Delivered) is previous
  const previousOrders = useMemo(
    () => (latestOrder ? orders.slice(1) : orders),
    [orders, latestOrder]
  );

  const [expandedPreviousId, setExpandedPreviousId] = useState(null);

  const orderTotal = useMemo(() => {
    if (!latestOrder) return 0;
    if (latestOrder.total) return Number(latestOrder.total);
    return (latestOrder.items || []).reduce((sum, it) => sum + Number(it.price) * Number(it.qty), 0);
  }, [latestOrder]);

  // When the backend reports this customer's latest order as Delivered,
  // mirror that into our local orders so it moves into Previous Orders.
  useEffect(() => {
    if (!backendOrder || backendOrder.status !== "Delivered") return;
    if (!orders.length || !latestOrder) return;

    // Only update local orders if this order is not already marked as Delivered
    const needsUpdate = orders.some(
      (o) => o.id === latestOrder.id && o.orderStatus !== "Delivered"
    );
    if (!needsUpdate) return;

    const updatedOrders = orders.map((o) =>
      o.id === latestOrder.id ? { ...o, orderStatus: "Delivered" } : o
    );

    setOrders(updatedOrders);
    try {
      localStorage.setItem("orders", JSON.stringify(updatedOrders));
    } catch {}
  }, [backendOrder, latestOrder, orders]);

  async function handleCancel() {
    if (!latestOrder) return;

    // If we don't have backend info, just update local to avoid confusion
    const protectedStatuses = ["Out for Delivery", "Delivered", "Out of Stock", "Cancelled"];
    if (protectedStatuses.includes(liveStatus)) {
      showToast("This order can no longer be cancelled.", "warning");
      return;
    }

    try {
      if (backendOrder && backendOrder._id) {
        await fetch(`http://localhost:7000/api/customer-orders/${backendOrder._id}/status`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: "Cancelled" }),
        });
        setBackendOrder({ ...backendOrder, status: "Cancelled" });
      }
    } catch {}

    // Mirror cancellation locally so the page reflects it
    const updated = { ...latestOrder, orderStatus: "Cancelled by user" };
    const updatedOrders = orders.map((o) =>
      o.id === latestOrder.id ? updated : o
    );
    setOrders(updatedOrders);
    localStorage.setItem("orders", JSON.stringify(updatedOrders));
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 via-orange-50/40 to-white font-sans">
      <Navbar />

      <div className="max-w-3xl mx-auto py-10 px-6 md:px-10">
        <div className="mb-4 text-center">
          <p className="text-xs font-semibold tracking-[0.25em] text-yellow-500 uppercase mb-2">
            Your order
          </p>
          <h1 className="text-2xl md:text-3xl font-extrabold text-gray-800 flex items-center justify-center gap-2">
            {isCancelled ? (
              <>
                <span className="text-red-500">❌</span>
                <span>Order Cancelled</span>
              </>
            ) : (
              <>
                <span className="text-yellow-500">🧾</span>
                <span>Your Orders</span>
              </>
            )}
          </h1>
          {latestOrder && (
            <div className="mt-2 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/80 border border-yellow-200 text-[11px] md:text-xs text-gray-700 shadow-sm">
              <span className="font-semibold text-gray-500">Status:</span>
              <span className={`font-semibold ${isCancelled ? "text-red-600" : "text-blue-700"}`}>
                {displayStatus}
              </span>
            </div>
          )}
        </div>

        {latestOrder && (
          <div className="mb-6 flex justify-start">
            <button
              onClick={() => navigate("/customer-home")}
              className="px-5 py-2 rounded-full bg-white border border-yellow-300 text-yellow-700 text-sm md:text-base font-semibold hover:bg-yellow-50 shadow-sm hover:shadow-md"
            >
              ← Back to Home
            </button>
          </div>
        )}

        {!latestOrder ? (
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-yellow-200 p-8 text-center text-gray-600">
            <p className="text-lg font-medium mb-2">No orders yet.</p>
            <p className="text-sm mb-4">Start exploring our menu and place your first order.</p>
            <button
              onClick={() => navigate("/customer-menu")}
              className="px-6 py-2.5 rounded-full bg-yellow-500 text-white font-semibold hover:bg-yellow-600 shadow-md hover:shadow-lg transition-all duration-300"
            >
              Go to Menu
            </button>
          </div>
        ) : (
          <>
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-md mb-4 border border-yellow-100 overflow-hidden">
              <div className="px-6 py-3 bg-gradient-to-r from-yellow-400 to-orange-400 text-white">
                <h2 className="text-lg md:text-xl font-semibold">Order Summary</h2>
              </div>
              <div className="px-6 pt-3 pb-1 text-gray-800 text-xs md:text-sm flex flex-wrap justify-between gap-2 border-b border-gray-100">
                <div className="font-medium">Total: ₹{orderTotal.toFixed(1)}</div>
                <div className="flex flex-col items-start md:items-end gap-0.5 text-[11px] md:text-xs">
                  {latestOrder?.paymentStatus && (
                    <span className="text-green-700 font-semibold">{latestOrder.paymentStatus}</span>
                  )}
                  {displayStatus && displayStatus !== "Delivered" && (
                    <span className={`${isCancelled ? "text-red-600" : "text-blue-700"} font-semibold`}>
                      Live status: {displayStatus}
                    </span>
                  )}
                  {latestOrder?.orderStatus && (
                    <span className="text-red-600 font-semibold">{latestOrder.orderStatus}</span>
                  )}
                </div>
              </div>
              <div className="px-6 pb-4 pt-2 text-gray-800 divide-y divide-gray-100">
                {(latestOrder.items || []).map((it) => (
                  <div key={it.id} className="flex items-center justify-between py-3 text-sm md:text-base">
                    <div>
                      <div>{it.name}</div>
                      <div className="text-xs md:text-sm text-gray-600">{it.qty} × ₹{Number(it.price).toFixed(1)}</div>
                    </div>
                    <div className="font-medium">₹{(Number(it.qty) * Number(it.price)).toFixed(1)}</div>
                  </div>
                ))}
                {(!latestOrder.items || latestOrder.items.length === 0) && (
                  <div className="text-gray-500">No items found in this order.</div>
                )}
              </div>
            </div>

            {!isCancelled && (
              <div className="mb-6 flex justify-start">
                <button
                  onClick={handleCancel}
                  className="px-6 py-2 rounded-full bg-red-500 text-white hover:bg-red-600 shadow-sm hover:shadow-md text-sm md:text-base"
                >
                  Cancel Order
                </button>
              </div>
            )}

            <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-md mb-6 border border-yellow-100 overflow-hidden">
              <div className="px-6 py-3 bg-gradient-to-r from-yellow-400 to-orange-400 text-white">
                <h2 className="text-lg md:text-xl font-semibold">Shipping Address</h2>
              </div>
              <div className="px-6 pb-4 pt-3 space-y-2 text-gray-800 text-sm md:text-base">
                <div className="flex items-center gap-3"><span>👤</span><span>{profile.name || "-"}</span></div>
                <div className="flex items-center gap-3"><span>📞</span><span>{profile.phone || "-"}</span></div>
                <div className="flex items-center gap-3"><span>🏡</span><span>{profile.address || "-"}</span></div>
              </div>
            </div>

            {previousOrders.length > 0 && (
              <div className="mt-10">
                <div className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-yellow-400 to-orange-400 text-white text-sm font-semibold mb-4">
                  Previous Orders
                </div>
                <div className="space-y-4">
                  {previousOrders
                    .slice()
                    .reverse()
                    .map((order) => {
                      const total = order.total
                        ? Number(order.total)
                        : (order.items || []).reduce(
                            (sum, it) => sum + Number(it.price) * Number(it.qty),
                            0
                          );

                      return (
                        <div
                          key={order.id}
                          className="bg-white/95 backdrop-blur-sm rounded-xl shadow-md border border-yellow-50 text-sm text-gray-800"
                        >
                          <div className="px-4 py-3">
                            <div className="flex justify-between items-center mb-1">
                              <div className="font-semibold">Order #{order.id}</div>
                              <div className="text-[11px] text-gray-500">
                                {order.date ? new Date(order.date).toLocaleString() : ""}
                              </div>
                            </div>
                            <div className="flex justify-between items-center mb-1">
                              <div>Total:</div>
                              <div className="font-semibold">₹{total.toFixed(1)}</div>
                            </div>
                            {order.paymentStatus && (
                              <div className="text-xs text-green-700">{order.paymentStatus}</div>
                            )}
                            {order.orderStatus && (
                              <div className="text-xs text-red-600">{order.orderStatus}</div>
                            )}

                            <div className="mt-3 flex items-center gap-3">
                              <button
                                type="button"
                                onClick={() =>
                                  setExpandedPreviousId((prev) =>
                                    prev === order.id ? null : order.id
                                  )
                                }
                                className="px-3 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-800 hover:bg-yellow-200"
                              >
                                {expandedPreviousId === order.id
                                  ? "Hide Details"
                                  : "Order Details"}
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  const updated = orders.filter((o) => o.id !== order.id);
                                  setOrders(updated);
                                  localStorage.setItem("orders", JSON.stringify(updated));
                                  setExpandedPreviousId((prev) =>
                                    prev === order.id ? null : prev
                                  );
                                  showToast("Previous order deleted.", "success");
                                }}
                                className="px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700 hover:bg-red-200"
                              >
                                Delete Order
                              </button>
                            </div>

                            {expandedPreviousId === order.id && (
                              <div className="mt-3 border-t pt-3 text-xs text-gray-700 space-y-1">
                                {(order.items || []).length > 0 ? (
                                  <div className="space-y-1">
                                    {(order.items || []).map((it) => (
                                      <div
                                        key={it.id}
                                        className="flex justify-between items-center"
                                      >
                                        <span>
                                          {it.name}
                                          <span className="text-gray-500">
                                            ({it.qty} × ₹{Number(it.price).toFixed(1)})
                                          </span>
                                        </span>
                                        <span className="font-medium">
                                          ₹{(Number(it.qty) * Number(it.price)).toFixed(1)}
                                        </span>
                                      </div>
                                    ))}
                                  </div>
                                ) : (
                                  <div className="text-gray-500">
                                    No items stored for this order.
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
