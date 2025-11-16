import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Payment from "./Payment";

export default function PaymentPage() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const initialMethod = params.get("method") || "card";
  const [redirectToOrders, setRedirectToOrders] = useState(false);

  const { cart, total } = useMemo(() => {
    let c = [];
    try { c = JSON.parse(localStorage.getItem("cart") || "[]"); } catch {}
    const subtotal = c.reduce((s, it) => s + Number(it.price) * Number(it.qty), 0);
    const t = subtotal + Math.round(subtotal * 0.05);
    return { cart: Array.isArray(c) ? c : [], total: Number(t.toFixed(2)) };
  }, []);

  async function handleSuccess() {
    // Read the same per-customer profile used in Checkout/Profile so DB matches the UI
    const user = (() => {
      try {
        return JSON.parse(localStorage.getItem("customerUser") || "null") || {};
      } catch {
        return {};
      }
    })();

    const customerEmail = user.email || "";
    const key = customerEmail ? `profile_${customerEmail}` : "profile";

    const prof = (() => {
      try {
        return JSON.parse(localStorage.getItem(key) || "null") || {};
      } catch {
        return {};
      }
    })();

    const address = prof.address || "";
    const customerName = prof.name || "";
    const customerPhone = prof.phone || "";
    const paymentStatus = initialMethod === "cod"
      ? "Payment on delivery"
      : `Paid via ${initialMethod.toUpperCase()}`;
    const payload = { items: cart, total, paymentMethod: initialMethod, paymentStatus, address, customerName, customerPhone, customerEmail };

    // Send to backend to persist in MongoDB
    try {
      fetch('http://localhost:7000/api/customer-orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      }).catch(() => {});
    } catch {}

    // Store order locally so Orders page continues to work
    const order = { id: Date.now(), date: new Date().toISOString(), customerEmail, ...payload };
    try {
      const existing = JSON.parse(localStorage.getItem("orders") || "[]");
      const next = Array.isArray(existing) ? [...existing, order] : [order];
      localStorage.setItem("orders", JSON.stringify(next));
    } catch {}

    try { localStorage.removeItem("cart"); } catch {}
    setRedirectToOrders(true);
  }

  useEffect(() => {
    if (redirectToOrders) {
      navigate("/customer-orders");
    }
  }, [redirectToOrders, navigate]);

  return (
    <Payment
      amount={total}
      vpa="yourvpa@upi"
      payeeName="YamYard"
      txnNote={`Order total ₹${total.toFixed(1)}`}
      onSuccess={handleSuccess}
      initialMethod={initialMethod}
      autoOpenUpiIntent={initialMethod === "upi"}
      cartItems={cart}
    />
  );
}
