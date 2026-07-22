import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import api from '../services/api';

// ─── Razorpay SDK Loader ─────────────────────────────────────────────────────
const loadRazorpay = () =>
    new Promise((resolve) => {
        if (window.Razorpay) { resolve(true); return; }
        const script = document.createElement('script');
        script.src = 'https://checkout.razorpay.com/v1/checkout.js';
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
    });

// ─── Payment Method Config ───────────────────────────────────────────────────
// `rzpMethod` maps to Razorpay's `method` option for pre-selecting checkout tab
const PAYMENT_METHODS = [
    {
        id: 'card',
        rzpMethod: 'card',
        label: 'Card',
        subtext: 'Credit / Debit',
        icon: (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
                    d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
        ),
        gradient: 'from-[#0288D1] to-[#01579B]',
        ring: 'ring-[#0288D1]',
        bg: 'bg-[#E1F5FE]',
        iconColor: 'text-[#0288D1]',
    },
    {
        id: 'upi',
        rzpMethod: 'upi',
        label: 'UPI',
        subtext: 'GPay · PhonePe · Paytm',
        icon: <span className="text-2xl font-black leading-none">₹</span>,
        gradient: 'from-[#26A69A] to-[#00796B]',
        ring: 'ring-[#26A69A]',
        bg: 'bg-[#E0F2F1]',
        iconColor: 'text-[#26A69A]',
    },
    {
        id: 'netbanking',
        rzpMethod: 'netbanking',
        label: 'Net Banking',
        subtext: 'All major banks',
        icon: (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
                    d="M3 6l9-3 9 3M3 6v14a1 1 0 001 1h4a1 1 0 001-1v-4a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 001 1h4a1 1 0 001-1V6M3 6h18" />
            </svg>
        ),
        gradient: 'from-[#5C6BC0] to-[#3949AB]',
        ring: 'ring-[#5C6BC0]',
        bg: 'bg-[#E8EAF6]',
        iconColor: 'text-[#5C6BC0]',
    },
    {
        id: 'wallet',
        rzpMethod: 'wallet',
        label: 'Wallet',
        subtext: 'Freecharge · Mobikwik',
        icon: (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
                    d="M3 9a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V9zm14 3h.01" />
            </svg>
        ),
        gradient: 'from-[#FFA726] to-[#E65100]',
        ring: 'ring-[#FFA726]',
        bg: 'bg-[#FFF3E0]',
        iconColor: 'text-[#FFA726]',
    },
    {
        id: 'emi',
        rzpMethod: 'emi',
        label: 'EMI',
        subtext: 'No-cost EMI options',
        icon: (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
                    d="M8 7V3m8 4V3M3 11h18M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
        ),
        gradient: 'from-[#AB47BC] to-[#7B1FA2]',
        ring: 'ring-[#AB47BC]',
        bg: 'bg-[#F3E5F5]',
        iconColor: 'text-[#AB47BC]',
    },
    {
        id: 'any',
        rzpMethod: null,
        label: 'Any Method',
        subtext: 'Let Razorpay choose',
        icon: (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
                    d="M4 6h16M4 12h16M4 18h16" />
            </svg>
        ),
        gradient: 'from-[#2E7D32] to-[#1B5E20]',
        ring: 'ring-[#2E7D32]',
        bg: 'bg-[#E8F5E9]',
        iconColor: 'text-[#2E7D32]',
    },
];

const PRESET_AMOUNTS = [100, 500, 1000, 2500, 5000];

// ─── Small reusable components ───────────────────────────────────────────────
function Spinner() {
    return (
        <>
            <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            <span>Processing…</span>
        </>
    );
}

function StepDot({ n, current }) {
    const done = current > n;
    const active = current === n;
    return (
        <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black transition-all
            ${done ? 'bg-[#2E7D32] text-white' : active ? 'bg-gray-900 text-white scale-110' : 'bg-gray-100 text-gray-400'}`}>
            {done ? '✓' : n}
        </span>
    );
}

// ─── Success confetti dots ────────────────────────────────────────────────────
const CONFETTI_COLORS = ['#2E7D32', '#0288D1', '#FFA726', '#26A69A', '#E91E63', '#9C27B0'];
function ConfettiDot({ style, color }) {
    return <div className="absolute w-2 h-2 rounded-full animate-bounce" style={{ backgroundColor: color, ...style }} />;
}

// ─── Main Modal ──────────────────────────────────────────────────────────────
export default function PaymentModal({ isOpen, onClose, category }) {
    const user = useSelector((s) => s.user);

    const [step, setStep] = useState(1);           // 1=amount 2=method 3=processing 4=success 5=failed
    const [amount, setAmount] = useState(500);
    const [customAmount, setCustomAmount] = useState('');
    const [selectedMethod, setSelectedMethod] = useState(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [paymentResult, setPaymentResult] = useState(null);   // { paymentId, orderId, donationId }
    const [errorMsg, setErrorMsg] = useState('');

    // Reset on open
    useEffect(() => {
        if (isOpen) {
            setStep(1);
            setAmount(500);
            setCustomAmount('');
            setSelectedMethod(null);
            setIsProcessing(false);
            setPaymentResult(null);
            setErrorMsg('');
        }
    }, [isOpen]);

    if (!isOpen || !category) return null;

    const finalAmount = amount || parseInt(customAmount) || 0;

    // ── Core payment flow ────────────────────────────────────────────────────
    const handlePay = async (methodObj) => {
        setIsProcessing(true);
        setStep(3);

        // 1. Load Razorpay SDK
        const loaded = await loadRazorpay();
        if (!loaded) {
            setErrorMsg('Razorpay SDK failed to load. Please check your internet connection.');
            setStep(5);
            setIsProcessing(false);
            return;
        }

        try {
            // 2. Create order on backend
            const { data: orderData } = await api.post('/api/donation/intent', {
                amount: finalAmount * 100,   // paise
                currency: 'INR',
                categoryId: String(category.id || 1),
                categoryName: category.title,
            });

            // 3. Pre-record donation as PENDING
            const { data: pendingDonation } = await api.post('/api/donation/record', {
                categoryId: String(category.id || 1),
                categoryName: category.title,
                amount: finalAmount,
                currency: 'INR',
                paymentMethod: methodObj?.id || 'razorpay',
                reference: orderData.orderId,       // Razorpay order_id as initial ref
            });

            // 4. Build Razorpay options
            const options = {
                key: orderData.keyId || 'rzp_test_SfLDAbDN80tY2C',
                amount: parseInt(orderData.amount),
                currency: orderData.currency || 'INR',
                name: 'NatureNexus',
                description: `Donation — ${category.title}`,
                image: 'https://i.imgur.com/n5tjHFD.png',
                order_id: orderData.orderId,
                prefill: {
                    name: user?.username || 'Valued Donor',
                    email: user?.email || '',
                    contact: '',
                },
                notes: {
                    category: category.title,
                    donor: user?.username || 'anonymous',
                    donationId: String(pendingDonation.id),
                },
                theme: { color: '#2E7D32', backdrop_color: 'rgba(0,0,0,0.75)' },
                modal: {
                    ondismiss: () => {
                        setIsProcessing(false);
                        setStep(2);
                    },
                    confirm_close: true,
                },
                // Pre-select the payment tab if a method was chosen
                ...(methodObj?.rzpMethod ? { method: { [methodObj.rzpMethod]: true } } : {}),

                handler: async (response) => {
                    try {
                        // 5. Verify signature on backend & confirm donation
                        const { data: verifyData } = await api.post('/api/donation/verify', {
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_signature: response.razorpay_signature,
                            donationId: pendingDonation.id,
                        });

                        if (!verifyData.verified) {
                            throw new Error(verifyData.message || 'Signature verification failed');
                        }

                        setPaymentResult({
                            paymentId: response.razorpay_payment_id,
                            orderId: response.razorpay_order_id,
                            donationId: verifyData.donationId,
                            methodLabel: methodObj?.label || 'Razorpay',
                        });
                        setIsProcessing(false);
                        setStep(4);
                    } catch (err) {
                        console.error('Verify/confirm error:', err);
                        setErrorMsg(
                            err?.response?.data?.message ||
                            err.message ||
                            'Payment passed but recording failed. Please contact support.'
                        );
                        setIsProcessing(false);
                        setStep(5);
                    }
                },
            };

            const rzp = new window.Razorpay(options);
            rzp.on('payment.failed', (response) => {
                setErrorMsg(response.error?.description || 'Payment failed. Please try again.');
                setIsProcessing(false);
                setStep(5);
            });
            rzp.open();
        } catch (err) {
            console.error('Order creation error:', err);
            setErrorMsg(
                err?.response?.data?.error ||
                err.message ||
                'Could not create payment order. Please try again.'
            );
            setIsProcessing(false);
            setStep(5);
        }
    };

    // ── Render ────────────────────────────────────────────────────────────────
    return (
        <div className="fixed inset-0 z-[300] flex items-end sm:items-center justify-center p-0 sm:p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/70 backdrop-blur-sm"
                onClick={!isProcessing && step !== 4 ? onClose : undefined}
            />

            {/* Modal card */}
            <div className="relative bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl w-full max-w-md flex flex-col overflow-hidden"
                style={{ maxHeight: '92vh' }}>

                {/* ══ Header ══════════════════════════════════════════════════ */}
                <div className={`shrink-0 px-6 pt-6 pb-4 relative overflow-hidden
                    ${step === 4 ? 'bg-gradient-to-br from-[#E8F5E9] via-white to-[#E0F2F1]' : 'bg-white border-b border-gray-100'}`}>

                    {/* Category image tint (steps 1–3) */}
                    {step < 4 && category.image && (
                        <>
                            <div className="absolute inset-0 bg-cover bg-center opacity-[0.06]"
                                style={{ backgroundImage: `url(${category.image})` }} />
                            <div className="absolute inset-0 bg-white/80" />
                        </>
                    )}

                    <div className="relative z-10">
                        {/* Top row */}
                        <div className="flex items-start justify-between mb-3">
                            <div>
                                {step === 4 ? (
                                    <div className="flex items-center gap-3">
                                        <div className="w-11 h-11 bg-[#E8F5E9] rounded-2xl flex items-center justify-center text-2xl shadow-sm border border-[#C8E6C9]">🎉</div>
                                        <div>
                                            <h2 className="text-xl font-black text-gray-900">Payment Successful!</h2>
                                            <p className="text-[#2E7D32] text-xs font-bold mt-0.5">Thank you, changemaker 🌿</p>
                                        </div>
                                    </div>
                                ) : step === 5 ? (
                                    <div className="flex items-center gap-3">
                                        <div className="w-11 h-11 bg-red-50 rounded-2xl flex items-center justify-center text-2xl border border-red-100">❌</div>
                                        <div>
                                            <h2 className="text-xl font-black text-gray-900">Payment Failed</h2>
                                            <p className="text-red-500 text-xs font-bold mt-0.5">Something went wrong</p>
                                        </div>
                                    </div>
                                ) : step === 3 ? (
                                    <div className="flex items-center gap-3">
                                        <div className="w-11 h-11 bg-[#E8F5E9] rounded-2xl flex items-center justify-center border border-[#C8E6C9]">
                                            <svg className="animate-spin w-5 h-5 text-[#2E7D32]" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h2 className="text-xl font-black text-gray-900">Opening Checkout…</h2>
                                            <p className="text-gray-500 text-xs font-medium mt-0.5">Powered by Razorpay</p>
                                        </div>
                                    </div>
                                ) : (
                                    <>
                                        <p className="text-[#2E7D32] font-bold text-[10px] uppercase tracking-widest mb-0.5">Supporting</p>
                                        <h2 className="text-lg font-black text-gray-900 flex items-center gap-1.5">
                                            <span>{category.emoji}</span> {category.title}
                                        </h2>
                                    </>
                                )}
                            </div>

                            {/* Close button */}
                            {!isProcessing && step !== 3 && (
                                <button onClick={onClose}
                                    className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors text-gray-500">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            )}
                        </div>

                        {/* Step indicator (steps 1‑2 only) */}
                        {(step === 1 || step === 2) && (
                            <div className="flex items-center gap-2 mt-1">
                                {['Amount', 'Method'].map((label, i) => (
                                    <React.Fragment key={label}>
                                        <div className={`flex items-center gap-1.5 text-xs font-bold transition-colors
                                            ${step > i + 1 ? 'text-[#2E7D32]' : step === i + 1 ? 'text-gray-900' : 'text-gray-400'}`}>
                                            <StepDot n={i + 1} current={step} />
                                            {label}
                                        </div>
                                        {i < 1 && <div className={`flex-1 h-px ${step > i + 1 ? 'bg-[#C8E6C9]' : 'bg-gray-200'}`} />}
                                    </React.Fragment>
                                ))}

                                {/* Razorpay badge */}
                                <div className="ml-auto flex items-center gap-1 bg-[#072654]/5 border border-[#072654]/10 rounded-full px-2.5 py-1">
                                    <svg viewBox="0 0 24 24" className="w-3 h-3" fill="#072654">
                                        <path d="M14.358.37L8.764 15.156l3.51.003L7.638 23.63l8.922-12.042-3.54-.003L17.628.37z"/>
                                    </svg>
                                    <span className="text-[9px] font-black text-[#072654] uppercase tracking-wider">Razorpay</span>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* ══ Body ════════════════════════════════════════════════════ */}
                <div className="flex-1 overflow-y-auto px-6 py-5">

                    {/* ── STEP 1 — Amount ──────────────────────────────────── */}
                    {step === 1 && (
                        <div className="space-y-5">
                            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Select donation amount (₹)</p>

                            <div className="grid grid-cols-3 gap-2.5">
                                {PRESET_AMOUNTS.map((p) => (
                                    <button key={p}
                                        onClick={() => { setAmount(p); setCustomAmount(''); }}
                                        className={`py-3.5 rounded-2xl font-black text-sm border-2 transition-all duration-200
                                            ${amount === p
                                                ? 'bg-[#2E7D32] text-white border-[#2E7D32] shadow-lg shadow-[#2E7D32]/20 scale-105'
                                                : 'border-gray-200 text-gray-700 hover:border-[#A5D6A7] hover:bg-[#F1F8E9] hover:scale-[1.02]'
                                            }`}>
                                        ₹{p.toLocaleString('en-IN')}
                                    </button>
                                ))}
                            </div>

                            {/* Custom amount */}
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 font-black text-gray-400 pointer-events-none">₹</span>
                                <input
                                    type="number" min={1}
                                    placeholder="Enter custom amount"
                                    value={customAmount}
                                    onChange={(e) => { setCustomAmount(e.target.value); setAmount(null); }}
                                    className={`w-full border-2 rounded-xl pl-8 pr-4 py-3.5 font-bold text-gray-900 transition-colors focus:outline-none
                                        ${!amount && customAmount ? 'border-[#2E7D32] bg-[#F1F8E9]' : 'border-gray-200 focus:border-[#2E7D32] bg-gray-50'}`}
                                />
                            </div>

                            {/* Summary chip */}
                            {finalAmount > 0 && (
                                <div className="bg-gradient-to-r from-[#E8F5E9] to-[#E0F2F1] border border-[#C8E6C9] rounded-2xl p-4 flex justify-between items-center">
                                    <div>
                                        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">You're donating</p>
                                        <p className="text-3xl font-black text-[#2E7D32]">₹{finalAmount.toLocaleString('en-IN')}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs text-gray-500 font-medium">towards</p>
                                        <p className="text-sm font-black text-gray-800">{category.title}</p>
                                    </div>
                                </div>
                            )}

                            <button
                                disabled={finalAmount <= 0}
                                onClick={() => setStep(2)}
                                className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#2E7D32] to-[#388E3C] hover:from-[#1B5E20] hover:to-[#2E7D32] text-white font-black text-base shadow-lg shadow-[#2E7D32]/25 transition-all hover:scale-[1.01] active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed disabled:scale-100 flex items-center justify-center gap-2">
                                Continue to Payment
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                                </svg>
                            </button>

                            <p className="text-center text-[11px] text-gray-400 flex items-center justify-center gap-1.5">
                                <svg className="w-3 h-3 text-[#2E7D32]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                                256-bit SSL encryption · Secured by Razorpay
                            </p>
                        </div>
                    )}

                    {/* ── STEP 2 — Method ──────────────────────────────────── */}
                    {step === 2 && (
                        <div className="space-y-4">
                            {/* Amount pill */}
                            <div className="flex items-center justify-between">
                                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Choose payment method</p>
                                <button onClick={() => setStep(1)}
                                    className="text-[#2E7D32] text-xs font-bold hover:underline flex items-center gap-1">
                                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                                    </svg>
                                    ₹{finalAmount.toLocaleString('en-IN')}
                                </button>
                            </div>

                            {/* Method grid */}
                            <div className="grid grid-cols-2 gap-3">
                                {PAYMENT_METHODS.map((m) => (
                                    <button
                                        key={m.id}
                                        id={`pay-method-${m.id}`}
                                        onClick={() => { setSelectedMethod(m); handlePay(m); }}
                                        className={`group flex flex-col items-center gap-2.5 p-4 rounded-2xl border-2 transition-all duration-200
                                            hover:border-transparent hover:shadow-lg hover:scale-[1.03] active:scale-95
                                            ${selectedMethod?.id === m.id ? `border-transparent bg-gradient-to-br ${m.gradient} shadow-lg scale-[1.02]` : `${m.bg} border-gray-100`}`}>
                                        <div className={`transition-colors ${selectedMethod?.id === m.id ? 'text-white' : m.iconColor}`}>
                                            {m.icon}
                                        </div>
                                        <div className="text-center">
                                            <p className={`font-black text-sm transition-colors ${selectedMethod?.id === m.id ? 'text-white' : 'text-gray-900'}`}>
                                                {m.label}
                                            </p>
                                            <p className={`text-[10px] leading-tight mt-0.5 transition-colors ${selectedMethod?.id === m.id ? 'text-white/80' : 'text-gray-400'}`}>
                                                {m.subtext}
                                            </p>
                                        </div>
                                    </button>
                                ))}
                            </div>

                            {/* Razorpay trust block */}
                            <div className="mt-2 bg-[#072654]/[0.04] border border-[#072654]/10 rounded-2xl p-3.5 flex items-center gap-3">
                                <div className="shrink-0 w-9 h-9 bg-[#072654] rounded-xl flex items-center justify-center">
                                    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="white">
                                        <path d="M14.358.37L8.764 15.156l3.51.003L7.638 23.63l8.922-12.042-3.54-.003L17.628.37z"/>
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-[#072654] text-xs font-black">Powered by Razorpay</p>
                                    <p className="text-gray-500 text-[10px] font-medium mt-0.5">
                                        PCI-DSS compliant · Bank-grade TLS encryption
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ── STEP 3 — Processing / SDK loading ────────────────── */}
                    {step === 3 && (
                        <div className="py-10 flex flex-col items-center gap-6 text-center">
                            {/* Animated Razorpay logo pulse */}
                            <div className="relative">
                                <div className="w-20 h-20 bg-[#072654] rounded-3xl flex items-center justify-center shadow-xl shadow-[#072654]/30">
                                    <svg viewBox="0 0 24 24" className="w-10 h-10" fill="white">
                                        <path d="M14.358.37L8.764 15.156l3.51.003L7.638 23.63l8.922-12.042-3.54-.003L17.628.37z"/>
                                    </svg>
                                </div>
                                {/* Pulsing rings */}
                                <div className="absolute inset-0 rounded-3xl border-2 border-[#072654]/40 animate-ping" />
                                <div className="absolute -inset-3 rounded-3xl border border-[#072654]/10 animate-pulse" />
                            </div>
                            <div>
                                <p className="text-lg font-black text-gray-900">Opening Razorpay…</p>
                                <p className="text-gray-500 text-sm mt-1 font-medium">
                                    Secure checkout window is opening
                                </p>
                            </div>
                            <div className="flex gap-1.5">
                                {[0, 1, 2].map((i) => (
                                    <div key={i} className="w-2 h-2 bg-[#2E7D32] rounded-full animate-bounce"
                                        style={{ animationDelay: `${i * 0.15}s` }} />
                                ))}
                            </div>
                            <p className="text-[11px] text-gray-400 font-medium">
                                If the window doesn't open, please disable popup blockers.
                            </p>
                        </div>
                    )}

                    {/* ── STEP 4 — Success ─────────────────────────────────── */}
                    {step === 4 && (
                        <div className="relative py-4 text-center">
                            {/* Confetti dots */}
                            {Array.from({ length: 12 }).map((_, i) => (
                                <ConfettiDot
                                    key={i}
                                    color={CONFETTI_COLORS[i % CONFETTI_COLORS.length]}
                                    style={{
                                        top: `${Math.random() * 80}%`,
                                        left: `${Math.random() * 90}%`,
                                        animationDelay: `${i * 0.1}s`,
                                        animationDuration: `${0.6 + Math.random() * 0.6}s`,
                                    }}
                                />
                            ))}

                            {/* Big checkmark */}
                            <div className="relative w-24 h-24 mx-auto mb-5">
                                <div className="absolute inset-0 bg-[#E8F5E9] rounded-full animate-pulse opacity-60" />
                                <div className="relative w-24 h-24 bg-gradient-to-br from-[#2E7D32] to-[#388E3C] rounded-full flex items-center justify-center shadow-xl shadow-[#2E7D32]/30">
                                    <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                            </div>

                            <h3 className="text-2xl font-black text-gray-900 mb-1">Thank You! 🌿</h3>
                            <p className="text-gray-500 text-sm font-medium mb-1">
                                Your{' '}
                                <span className="font-black text-[#2E7D32]">₹{finalAmount.toLocaleString('en-IN')}</span>
                                {' '}donation to
                            </p>
                            <p className="text-gray-900 font-black mb-5">{category.title} has been received!</p>

                            {/* Receipt card */}
                            <div className="bg-[#F8FFFE] border border-[#C8E6C9] rounded-2xl p-4 text-left space-y-3 mb-5">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-gray-500 font-medium">Payment ID</span>
                                    <span className="font-mono font-bold text-gray-900 text-[11px] bg-gray-100 px-2 py-0.5 rounded-lg">
                                        {paymentResult?.paymentId || '—'}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-gray-500 font-medium">Order ID</span>
                                    <span className="font-mono font-bold text-gray-900 text-[11px] bg-gray-100 px-2 py-0.5 rounded-lg">
                                        {paymentResult?.orderId || '—'}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-gray-500 font-medium">Donation ID</span>
                                    <span className="font-bold text-gray-900">#{paymentResult?.donationId || '—'}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-gray-500 font-medium">Method</span>
                                    <span className="font-bold text-gray-900">{paymentResult?.methodLabel || 'Razorpay'}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm border-t border-[#C8E6C9] pt-3">
                                    <span className="text-gray-500 font-medium">Status</span>
                                    <span className="flex items-center gap-1.5 font-black text-[#2E7D32] text-sm">
                                        <span className="w-2 h-2 rounded-full bg-[#2E7D32] animate-pulse" />
                                        Verified & Confirmed
                                    </span>
                                </div>
                            </div>

                            {/* Razorpay powered badge */}
                            <div className="flex items-center justify-center gap-1.5 mb-5">
                                <svg viewBox="0 0 24 24" className="w-3 h-3" fill="#072654">
                                    <path d="M14.358.37L8.764 15.156l3.51.003L7.638 23.63l8.922-12.042-3.54-.003L17.628.37z"/>
                                </svg>
                                <span className="text-[10px] text-[#072654] font-bold uppercase tracking-wider">Payment secured by Razorpay</span>
                            </div>

                            <p className="text-xs text-gray-400 mb-5">
                                Your impact is tracked in real-time on your Dashboard.
                            </p>

                            <button onClick={onClose}
                                className="w-full bg-gradient-to-r from-[#2E7D32] to-[#388E3C] text-white font-black py-4 rounded-2xl shadow-lg shadow-[#2E7D32]/20 hover:scale-[1.01] active:scale-95 transition-all">
                                Back to Causes
                            </button>
                        </div>
                    )}

                    {/* ── STEP 5 — Failed / Error ───────────────────────────── */}
                    {step === 5 && (
                        <div className="py-6 text-center">
                            <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-red-100">
                                <svg className="w-10 h-10 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-black text-gray-900 mb-2">Payment Unsuccessful</h3>
                            <p className="text-gray-500 text-sm mb-5 leading-relaxed px-4">{errorMsg || 'An unexpected error occurred.'}</p>

                            <div className="space-y-3">
                                <button onClick={() => { setStep(2); setErrorMsg(''); }}
                                    className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#2E7D32] to-[#388E3C] text-white font-black shadow-md hover:scale-[1.01] active:scale-95 transition-all">
                                    Try Again
                                </button>
                                <button onClick={onClose}
                                    className="w-full py-3 rounded-2xl border-2 border-gray-200 text-gray-600 font-bold hover:bg-gray-50 transition-all">
                                    Cancel
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
