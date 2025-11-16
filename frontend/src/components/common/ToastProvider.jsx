import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toast, setToast] = useState({ message: "", type: "info" });
  const [visible, setVisible] = useState(false);

  const showToast = useCallback((message, type = "info") => {
    if (!message) return;
    setToast({ message, type });
    setVisible(true);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(() => setVisible(false), 3500);
    return () => clearTimeout(t);
  }, [visible]);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {visible && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pointer-events-none">
          <div className="mt-16">
            <div
              className={`pointer-events-auto max-w-md px-5 py-4 rounded-2xl shadow-xl text-sm md:text-base text-white bg-opacity-95 backdrop-blur-md border flex items-start gap-3 transform transition-all duration-300 ${
                toast.type === "success"
                  ? "bg-emerald-600 border-emerald-300/60"
                  : toast.type === "error"
                  ? "bg-rose-600 border-rose-300/60"
                  : toast.type === "warning"
                  ? "bg-amber-500 border-amber-300/60"
                  : "bg-slate-800 border-slate-500/60"
              }`}
            >
              <span className="text-lg md:text-xl">
                {toast.type === "success" && "✅"}
                {toast.type === "error" && "⚠️"}
                {toast.type === "warning" && "⚠️"}
                {toast.type === "info" && "ℹ️"}
              </span>
              <div className="leading-snug">
                <p className="font-semibold mb-0.5">
                  {toast.type === "success" && "Success"}
                  {toast.type === "error" && "Error"}
                  {toast.type === "warning" && "Warning"}
                  {toast.type === "info" && "Notice"}
                </p>
                <p className="opacity-95">{toast.message}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return ctx;
}
