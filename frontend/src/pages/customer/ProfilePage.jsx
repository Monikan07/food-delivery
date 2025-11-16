import React, { useEffect, useState } from "react";
import Navbar from "../../components/customer/Navbar";

export default function ProfilePage() {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });
  const [customerUser, setCustomerUser] = useState(null);
  const [saved, setSaved] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const u = JSON.parse(localStorage.getItem("customerUser") || "null");
      if (u) {
        setCustomerUser(u);
        const key = u.email ? `profile_${u.email}` : "profile";
        const data = JSON.parse(localStorage.getItem(key) || "null");
        if (data) setProfile(data);
      } else {
        const fallback = JSON.parse(localStorage.getItem("profile") || "null");
        if (fallback) setProfile(fallback);
      }
    } catch {}
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setProfile((p) => ({ ...p, [name]: value }));
    setSaved(false);
  }

  function handleSave(e) {
    e.preventDefault();
    try {
      const email = customerUser?.email;
      const key = email ? `profile_${email}` : "profile";
      localStorage.setItem(key, JSON.stringify(profile));
      setSaved(true);
      setOpen(false);
    } catch {}
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 via-orange-50/40 to-white font-sans">
      <Navbar />

      <div className="max-w-3xl mx-auto py-10 px-6 md:px-10">
        <div className="mb-8">
          <p className="text-xs font-semibold tracking-[0.25em] text-yellow-500 uppercase mb-2">
            Your profile
          </p>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-yellow-500 via-orange-500 to-rose-500 bg-clip-text text-transparent mb-2">
            Welcome, {profile.name || customerUser?.email || "Customer"}
          </h1>
          <p className="text-sm text-gray-600">
            Manage your shipping details below so your favourite dishes find you faster.
          </p>
        </div>

        <div className="relative">
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-yellow-300/40 via-orange-300/40 to-rose-300/40 blur-xl opacity-60 pointer-events-none" />
          <div className="relative bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl p-6 md:p-7 flex items-start justify-between gap-4 border border-yellow-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
            <div className="flex items-start gap-4">
              <div className="mt-1 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-yellow-400 to-orange-500 text-white text-xl shadow-sm">
                🏠
              </div>
              <div>
                <p className="text-gray-900 font-semibold text-sm md:text-base">
                  {profile.address ? profile.address : "Add your address"}
                </p>
                <p className="text-xs md:text-sm text-gray-600 mt-1 flex flex-wrap items-center gap-x-2">
                  <span>{profile.name || "Name"}</span>
                  {profile.phone && <span className="text-gray-400">•</span>}
                  {profile.phone && <span>{profile.phone}</span>}
                </p>
              </div>
            </div>
            <button
              onClick={() => setOpen(true)}
              className="px-4 py-2 text-xs md:text-sm font-semibold rounded-full border border-yellow-300 text-yellow-700 bg-yellow-50 hover:bg-yellow-100 hover:border-yellow-400 transition-colors duration-200 shadow-sm"
            >
              Edit
            </button>
          </div>
        </div>

        {saved && (
          <div className="mt-4 inline-flex items-center gap-2 text-green-600 text-sm font-medium bg-green-50 border border-green-100 rounded-full px-3 py-1 animate-pulse">
            <span className="text-xs">✔</span>
            <span>Details saved</span>
          </div>
        )}
      </div>

      {open && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <div className="absolute inset-0 flex items-start justify-center pt-24 px-4">
            <div className="w-full max-w-xl bg-white rounded-2xl shadow-2xl p-6 md:p-7 transform transition-transform duration-300 ease-out scale-100">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Edit Shipping Details</h2>
              <form onSubmit={handleSave} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input
                    name="name"
                    value={profile.name}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-yellow-400 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <input
                    name="phone"
                    value={profile.phone}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-yellow-400 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                  <textarea
                    name="address"
                    value={profile.address}
                    onChange={handleChange}
                    rows={3}
                    className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-yellow-400 outline-none"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="px-4 py-2 rounded-md border border-gray-300 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-md bg-yellow-600 text-white font-medium hover:bg-yellow-700"
                  >
                    Save
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
