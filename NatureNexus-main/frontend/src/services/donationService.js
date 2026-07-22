import api from './api';

// ─── Razorpay Order ───────────────────────────────────────────────────────────

/**
 * Create a Razorpay order on the backend.
 * @param {number} amountInPaise  - e.g. 50000 for ₹500
 * @param {string} currency       - 'INR'
 * @param {string} categoryId
 * @param {string} categoryName
 * @returns {Promise<{orderId, amount, currency, keyId}>}
 */
export const createPaymentIntent = (amountInPaise, currency, categoryId, categoryName) =>
    api.post('/api/donation/intent', {
        amount: amountInPaise,
        currency,
        categoryId: String(categoryId),
        categoryName,
    }).then(r => r.data);

// ─── Record donation (PENDING) ────────────────────────────────────────────────

/**
 * Pre-record a donation as PENDING before Razorpay checkout opens.
 */
export const recordDonation = (payload) =>
    api.post('/api/donation/record', payload).then(r => r.data);

// ─── Verify signature ─────────────────────────────────────────────────────────

/**
 * Verify Razorpay HMAC-SHA256 signature after successful checkout.
 * @param {object} verifyPayload - { razorpay_order_id, razorpay_payment_id, razorpay_signature, donationId }
 * @returns {Promise<{verified, donationId, status, paymentId}>}
 */
export const verifyPayment = (verifyPayload) =>
    api.post('/api/donation/verify', verifyPayload).then(r => r.data);

// ─── User donation history ─────────────────────────────────────────────────────

/**
 * Fetch the logged-in user's full donation history, newest first.
 * @returns {Promise<Donation[]>}
 */
export const getMyDonations = () =>
    api.get('/api/donation/my').then(r => r.data);

// ─── Leaderboard ──────────────────────────────────────────────────────────────

/**
 * Fetch the top-10 donors leaderboard.
 * @returns {Promise<{topDonors: {username, totalAmount}[]}>}
 */
export const getLeaderboard = () =>
    api.get('/api/donation/leaderboard').then(r => r.data);

// ─── Global stats ─────────────────────────────────────────────────────────────

/**
 * Fetch platform-wide donation statistics.
 * @returns {Promise<{totalRaised, totalDonors, totalDonations}>}
 */
export const getGlobalStats = () =>
    api.get('/api/donation/stats').then(r => r.data);
