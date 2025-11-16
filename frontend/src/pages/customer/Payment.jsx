import React, { useEffect, useRef, useState } from 'react';
import chefLogo from "../../assets/chef-logo.jpg";
import { useToast } from "../../components/common/ToastProvider.jsx";

/*
  Payment.jsx
  A neat, self-contained React component that reproduces the payment modal UI
  shown in the attachment. Uses Tailwind CSS classes (project already has Tailwind).

  Usage:
    import Payment from './Pages/Payment';
    <Payment />

  Notes: this is a presentational component with minimal form validation for
  demonstration. Hook it into your checkout flow or replace handlers as needed.
*/

export default function Payment({ amount = 150, vpa = 'demo@upi', payeeName = 'Merchant', txnNote = 'Order Payment', onSuccess, initialMethod = 'card', autoOpenUpiIntent = false, cartItems = [] }) {
  const [method, setMethod] = useState(initialMethod);
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [name, setName] = useState('');
  const [saveCard, setSaveCard] = useState(false);
  const [upiConfirmed, setUpiConfirmed] = useState(false);
  const [selectedBank, setSelectedBank] = useState('HDFC Bank');
  const [selectedWallet, setSelectedWallet] = useState('PhonePe');
  const [payLaterMobile, setPayLaterMobile] = useState('');
  const upiOpenedRef = useRef(false);
  const [success, setSuccess] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(4);
  const [profile, setProfile] = useState({ name: 'Guest', phone: '' });
  const [customerUser, setCustomerUser] = useState(null);
  const { showToast } = useToast();

  // Simple labels for card/bank/wallet options (no external image URLs to avoid console errors)
  const cardLogos = [
    { alt: 'Visa', label: 'Visa' },
    { alt: 'Mastercard', label: 'Mastercard' },
    { alt: 'American Express', label: 'Amex' },
    { alt: 'RuPay', label: 'RuPay' },
  ];

  const bankOptions = [
    { name: 'HDFC Bank' },
    { name: 'ICICI Bank' },
    { name: 'State Bank of India' },
    { name: 'Axis Bank' },
    { name: 'Kotak Mahindra Bank' },
  ];

  const walletOptions = [
    { name: 'PhonePe' },
    { name: 'Paytm' },
    { name: 'Amazon Pay' },
    { name: 'Mobikwik' },
  ];

  useEffect(() => {
    setMethod(initialMethod);
  }, [initialMethod]);

  // We no longer auto-open the UPI deep link on load because desktop browsers
  // without a UPI handler log errors. The user can still click the link below
  // the QR code on a device that supports UPI.

  // Load logged-in customer and their profile for the left panel
  useEffect(() => {
    try {
      const u = JSON.parse(localStorage.getItem('customerUser') || 'null');
      if (u) setCustomerUser(u);
    } catch {}
  }, []);

  useEffect(() => {
    const email = customerUser?.email;
    const key = email ? `profile_${email}` : 'profile';
    try {
      const p = JSON.parse(localStorage.getItem(key) || 'null');
      if (p && (p.name || p.phone)) {
        setProfile({ name: p.name || 'Guest', phone: p.phone || '' });
      } else if (email) {
        // Fallback: show email as name if no saved profile for this customer yet
        setProfile({ name: email, phone: '' });
      } else {
        setProfile({ name: 'Guest', phone: '' });
      }
    } catch {
      setProfile({ name: email || 'Guest', phone: '' });
    }
  }, [customerUser?.email]);

  useEffect(() => {
    if (!success) return;
    setSecondsLeft(4);

    const intervalId = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);

    // Call onSuccess once after the countdown completes, decoupled from render
    const timeoutId = setTimeout(() => {
      if (typeof onSuccess === 'function') {
        onSuccess();
      }
    }, 4000);

    return () => {
      clearInterval(intervalId);
      clearTimeout(timeoutId);
    };
  }, [success, onSuccess]);

  const onContinue = async (e) => {
    e.preventDefault();
    if (method === 'upi') {
      if (!upiConfirmed) {
        showToast('Please complete the UPI payment and tick the confirmation checkbox.', 'warning');
        return;
      }
      setSuccess(true);
      return;
    }
    if (method === 'netbanking' || method === 'wallet' || method === 'paylater') {
      if (method === 'netbanking' && !selectedBank) {
        showToast('Please select a bank.', 'warning');
        return;
      }
      if (method === 'wallet' && !selectedWallet) {
        showToast('Please select a wallet.', 'warning');
        return;
      }
      if (method === 'paylater') {
        const validMobile = /^\d{10}$/.test((payLaterMobile || '').trim());
        if (!validMobile) {
          showToast('Enter a valid 10-digit mobile number for Pay Later.', 'warning');
          return;
        }
      }
      setSuccess(true);
      return;
    }
    // Card validation
    const onlyDigits = (s) => (s || '').replace(/\s+/g, '');
    const num = onlyDigits(cardNumber);
    const validNum = /^\d{16}$/.test(num);
    const validCvv = /^\d{3,4}$/.test((cvv || '').trim());
    const validName = (name || '').trim().length > 1;
    // expiry MM/YY and not past
    const exp = (expiry || '').replace(/\s+/g, '');
    const m = exp.match(/^(0[1-9]|1[0-2])\/?(\d{2})$/);
    let validExp = false;
    if (m) {
      const mm = parseInt(m[1], 10);
      const yy = 2000 + parseInt(m[2], 10);
      const lastDay = new Date(yy, mm, 0);
      validExp = lastDay >= new Date();
    }
    if (!validNum || !validExp || !validCvv || !validName) {
      showToast('Please enter valid card details (16-digit number, valid MM/YY, 3-4 digit CVV, name).', 'warning');
      return;
    }
    // Card payment: create customer order directly, then show success screen
    try {
      // Use the same profile data shown in the left panel so DB matches the UI
      const userEmail = customerUser?.email || '';
      const address = profile.address || '';
      const customerName = profile.name || '';
      const customerPhone = profile.phone || '';

      const paymentStatus = 'Paid via CARD';
      const payload = {
        items: Array.isArray(cartItems) ? cartItems : [],
        total: amount,
        paymentMethod: 'card',
        paymentStatus,
        address,
        customerName,
        customerPhone,
        customerEmail: userEmail,
      };

      // Send to backend to persist in MongoDB
      try {
        fetch('http://localhost:7000/api/customer-orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        }).catch(() => {});
      } catch {}

      // Mirror to localStorage so Orders page continues to work
      try {
        const order = { id: Date.now(), date: new Date().toISOString(), customerEmail: userEmail, ...payload };
        const existing = JSON.parse(localStorage.getItem('orders') || '[]');
        const next = Array.isArray(existing) ? [...existing, order] : [order];
        localStorage.setItem('orders', JSON.stringify(next));
      } catch {}

      // Show payment success screen (onSuccess handler will navigate after countdown)
      setSuccess(true);
    } catch (err) {
      console.error('Card payment error', err);
      showToast('Payment service is temporarily unavailable. Please try again later.', 'error');
    }
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
        <div className="relative w-full max-w-3xl rounded-2xl overflow-hidden shadow-2xl">
          <div className="absolute right-4 top-4 bg-red-500 text-white text-xs px-2 py-1 rounded rotate-12 shadow">Test Mode</div>
          <div className="bg-green-600 p-10 text-center text-white">
            <div className="text-sm opacity-90 mb-2">You will be redirected in {secondsLeft} {secondsLeft === 1 ? 'second' : 'seconds'}</div>
            <h2 className="text-2xl md:text-3xl font-extrabold">Payment Successful</h2>
            <div className="mx-auto mt-6 w-20 h-20 rounded-full bg-white/10 border-4 border-white flex items-center justify-center">
              <svg className="w-10 h-10 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
            </div>
            <div className="mt-6 inline-block bg-white text-gray-800 rounded-xl px-6 py-4 text-left shadow">
              <div className="text-sm text-gray-500">{payeeName}</div>
              <div className="text-2xl font-bold">₹{Number(amount).toFixed(0)}</div>
              <div className="mt-2 text-xs text-gray-500 flex items-center gap-2">
                <span className="inline-flex items-center gap-1">VPA: <span className="font-medium">{vpa}</span></span>
                <span className="opacity-50">•</span>
                <span>{new Date().toLocaleString()}</span>
              </div>
            </div>
            <div className="mt-6 text-xs opacity-80">Secured by <span className="font-semibold">Razorpay</span></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="w-full max-w-6xl bg-white rounded-lg shadow-lg overflow-hidden grid grid-cols-3 relative">
        <div className="absolute right-4 top-4 bg-red-500 text-white text-xs px-2 py-1 rounded rotate-12 shadow">Test Mode</div>

        {/* Left static panel (yellow) */}
        <aside className="col-span-1 bg-amber-500 text-white p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src={chefLogo}
                alt="YamYard Logo"
                className="w-10 h-10 object-contain rounded-full border border-amber-300 bg-white"
              />
              <div className="text-sm font-semibold">{profile.name || 'Guest'}</div>
            </div>

            <div className="bg-amber-100 text-amber-900 rounded-md p-3 mb-4">
              <div className="text-xs">Price Summary</div>
              <div className="text-2xl font-bold">₹{amount}</div>
            </div>

            <div className="bg-amber-100 text-amber-900 rounded-md p-3 text-sm flex items-center justify-between">
              <div>Using as {profile.phone ? `+91 ${profile.phone}` : 'guest'}</div>
              <svg className="w-4 h-4 text-amber-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
            </div>
          </div>

          <div className="text-xs opacity-90">Secured by <span className="font-semibold">Razorpay</span></div>
        </aside>

        {/* Middle column: payment method list */}
        <div className="col-span-1 p-6 bg-amber-50">
          <h3 className="text-gray-700 font-semibold mb-4">Payment Options</h3>

          <div className="flex flex-col gap-3">
            <button
              onClick={() => setMethod('card')}
              className={`flex items-center justify-between p-3 rounded-md ${method === 'card' ? 'bg-white shadow' : 'hover:bg-white/60'}`}>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-white rounded-sm flex items-center justify-center text-xs font-bold">CC</div>
                <div className="text-sm font-medium text-amber-900">Cards</div>
              </div>
              <div className="flex items-center gap-1 opacity-80 text-[10px] text-gray-500">
                {cardLogos.slice(0, 3).map((c) => (
                  <span
                    key={c.alt}
                    className="px-1.5 py-0.5 border border-gray-300 rounded bg-white/80"
                  >
                    {c.label}
                  </span>
                ))}
              </div>
            </button>

            <button
              onClick={() => setMethod('upi')}
              className={`flex items-center justify-between p-3 rounded-md ${method === 'upi' ? 'bg-white shadow' : 'hover:bg-white/60'}`}>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-white rounded-sm flex items-center justify-center text-xs">UPI</div>
                <div className="text-sm font-medium text-amber-900">UPI</div>
              </div>
              <div className="text-xs text-gray-400">Scan & Pay</div>
            </button>

            <button
              onClick={() => setMethod('netbanking')}
              className={`flex items-center justify-between p-3 rounded-md ${method === 'netbanking' ? 'bg-white shadow' : 'hover:bg-white/60'}`}>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-white rounded-sm flex items-center justify-center text-xs">NB</div>
                <div className="text-sm font-medium text-amber-900">Netbanking</div>
              </div>
              <div className="text-xs text-gray-400">Many banks</div>
            </button>

            <button
              onClick={() => setMethod('wallet')}
              className={`flex items-center justify-between p-3 rounded-md ${method === 'wallet' ? 'bg-white shadow' : 'hover:bg-white/60'}`}>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-white rounded-sm flex items-center justify-center text-xs">W</div>
                <div className="text-sm font-medium text-amber-900">Wallet</div>
              </div>
              <div className="text-xs text-gray-400">PhonePe • Paytm</div>
            </button>

            <button
              onClick={() => setMethod('paylater')}
              className={`flex items-center justify-between p-3 rounded-md ${method === 'paylater' ? 'bg-white shadow' : 'hover:bg-white/60'}`}>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-white rounded-sm flex items-center justify-center text-xs">PL</div>
                <div className="text-sm font-medium text-amber-900">Pay Later</div>
              </div>
              <div className="text-xs text-gray-400">Split pay</div>
            </button>
          </div>
        </div>

        {/* Right column: details / form */}
        <main className="col-span-1 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-700 font-semibold">{method === 'card' ? 'Add a new card' : method === 'upi' ? 'UPI Payment' : 'Payment details'}</h3>
            <div className="flex items-center gap-2 text-[10px] text-gray-500">
              {method === 'card' && cardLogos.map((c) => (
                <span
                  key={c.alt}
                  className="px-1.5 py-0.5 border border-gray-300 rounded bg-white/80"
                >
                  {c.label}
                </span>
              ))}
              {method === 'wallet' && walletOptions.map((w) => (
                <span
                  key={w.name}
                  className="px-1.5 py-0.5 border border-gray-300 rounded bg-white/80"
                >
                  {w.name}
                </span>
              ))}
            </div>
          </div>

          <form onSubmit={onContinue} className="space-y-3">
            {method === 'card' && (
              <>
                <input
                  type="text"
                  inputMode="numeric"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  placeholder="4111 1111 1111 1111"
                  className="w-full border border-gray-200 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-amber-300"
                />

                <div className="flex gap-3">
                  <input
                    type="text"
                    value={expiry}
                    onChange={(e) => setExpiry(e.target.value)}
                    placeholder="MM / YY"
                    className="flex-1 border border-gray-300 rounded-md p-3 focus:outline-none"
                  />

                  <input
                    type="password"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value)}
                    placeholder="CVV"
                    className="w-24 md:w-28 flex-none border border-gray-300 bg-white rounded-md p-3 focus:outline-none"
                  />
                </div>

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Name on card"
                  className="w-full border border-gray-200 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-amber-300"
                />

                <label className="inline-flex items-center text-sm">
                  <input type="checkbox" checked={saveCard} onChange={(e) => setSaveCard(e.target.checked)} className="mr-2" />
                  Save this card as per RBI guidelines
                </label>
              </>
            )}

            {/* UPI payment flow */}
            {method === 'upi' && (
              <div className="space-y-3">
                {(() => {
                  const upiUrl = `upi://pay?pa=${encodeURIComponent(vpa)}&pn=${encodeURIComponent(payeeName)}&am=${encodeURIComponent(amount)}&cu=INR&tn=${encodeURIComponent(txnNote)}`;
                  const qrApi = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(upiUrl)}`;
                  return (
                    <>
                      <div className="flex flex-col items-center gap-2">
                        <img src={qrApi} alt="UPI QR" className="w-56 h-56 bg-white p-2 rounded-md border" />
                        <a href={upiUrl} className="text-amber-700 text-sm underline" target="_blank" rel="noreferrer">Open in UPI app</a>
                        <div className="text-xs text-gray-500">Pay to {payeeName} ({vpa})</div>
                      </div>
                      <label className="inline-flex items-center text-sm">
                        <input type="checkbox" checked={upiConfirmed} onChange={(e) => setUpiConfirmed(e.target.checked)} className="mr-2" />
                        I have completed the payment in my UPI app
                      </label>
                    </>
                  );
                })()}
              </div>
            )}

            {/* Netbanking details */}
            {method === 'netbanking' && (
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-3">
                  {bankOptions.map((b) => (
                    <button
                      type="button"
                      key={b.name}
                      onClick={() => setSelectedBank(b.name)}
                      className={`border rounded-md p-2 flex items-center justify-center hover:border-amber-300 text-xs font-medium ${selectedBank === b.name ? 'border-amber-500 ring-2 ring-amber-200 bg-amber-50' : 'border-gray-200'}`}
                      title={b.name}
                    >
                      {b.name}
                    </button>
                  ))}
                </div>
                <select value={selectedBank} onChange={(e) => setSelectedBank(e.target.value)} className="w-full border border-gray-200 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-amber-300">
                  {bankOptions.map((b) => (
                    <option key={b.name} value={b.name}>{b.name}</option>
                  ))}
                </select>
                <div className="text-xs text-gray-500">You will be redirected to {selectedBank} to complete the payment.</div>
              </div>
            )}

            {/* Wallet details */}
            {method === 'wallet' && (
              <div className="space-y-3">
                <div className="grid grid-cols-4 gap-3">
                  {walletOptions.map((w) => (
                    <button
                      type="button"
                      key={w.name}
                      onClick={() => setSelectedWallet(w.name)}
                      className={`border rounded-md p-2 flex items-center justify-center hover:border-amber-300 text-xs font-medium ${selectedWallet === w.name ? 'border-amber-500 ring-2 ring-amber-200 bg-amber-50' : 'border-gray-200'}`}
                      title={w.name}
                    >
                      {w.name}
                    </button>
                  ))}
                </div>
                <select value={selectedWallet} onChange={(e) => setSelectedWallet(e.target.value)} className="w-full border border-gray-200 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-amber-300">
                  {walletOptions.map((w) => (
                    <option key={w.name} value={w.name}>{w.name}</option>
                  ))}
                </select>
                <div className="text-xs text-gray-500">We will prompt your {selectedWallet} wallet to approve this payment.</div>
              </div>
            )}

            {/* Pay Later details */}
            {method === 'paylater' && (
              <div className="space-y-3">
                <input
                  type="tel"
                  inputMode="tel"
                  value={payLaterMobile}
                  onChange={(e) => setPayLaterMobile(e.target.value)}
                  placeholder="Enter mobile number for Pay Later"
                  className="w-full border border-gray-200 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-amber-300"
                />
                <div className="text-xs text-gray-500">An OTP will be sent to verify and complete Pay Later.</div>
              </div>
            )}

            <button type="submit" className="w-full bg-amber-900 text-white py-3 rounded-md font-medium hover:bg-black/90">Continue</button>
          </form>
        </main>

      </div>
    </div>
  );
}

