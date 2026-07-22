package com.naturenexus.donation.service;

import com.naturenexus.donation.model.Donation;
import com.naturenexus.donation.repository.DonationRepository;
import com.razorpay.Order;
import com.razorpay.RazorpayClient;
import com.razorpay.RazorpayException;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.math.BigDecimal;
import java.nio.charset.StandardCharsets;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.HexFormat;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
public class DonationService {

    private final DonationRepository donationRepo;

    @Value("${razorpay.key-id}")
    private String razorpayKeyId;

    @Value("${razorpay.key-secret}")
    private String razorpayKeySecret;

    @Value("${razorpay.webhook-secret:}")
    private String razorpayWebhookSecret;

    public DonationService(DonationRepository donationRepo) {
        this.donationRepo = donationRepo;
    }

    // ── Razorpay — Create Order ───────────────────────────────────────────────

    /**
     * Creates a Razorpay Order and returns the order details to the frontend.
     *
     * @param amountInPaise amount * 100
     * @param currency      INR / USD
     * @param username      donor's username for metadata
     * @param categoryId    donation category
     */
    public Map<String, String> createRazorpayOrder(long amountInPaise,
                                                    String currency,
                                                    String username,
                                                    String categoryId) throws RazorpayException {
        RazorpayClient razorpay = new RazorpayClient(razorpayKeyId, razorpayKeySecret);

        JSONObject orderRequest = new JSONObject();
        orderRequest.put("amount", amountInPaise);
        orderRequest.put("currency", currency.toUpperCase());
        orderRequest.put("receipt", "rcpt_" + System.currentTimeMillis());

        JSONObject notes = new JSONObject();
        notes.put("donor", username);
        notes.put("category", categoryId);
        orderRequest.put("notes", notes);

        Order order = razorpay.orders.create(orderRequest);

        Map<String, String> result = new HashMap<>();
        result.put("orderId", order.get("id"));
        result.put("amount", String.valueOf(amountInPaise));
        result.put("currency", currency.toUpperCase());
        result.put("keyId", razorpayKeyId);
        return result;
    }

    // ── Record Donation ───────────────────────────────────────────────────────

    public Donation recordDonation(String username, String categoryId, String categoryName,
                                    BigDecimal amount, String currency, String method,
                                    String reference) {
        Donation donation = new Donation();
        donation.setDonorUsername(username);
        donation.setCategoryId(categoryId);
        donation.setCategoryName(categoryName);
        donation.setAmount(amount);
        donation.setCurrency(currency);
        donation.setPaymentMethod(method);
        donation.setPaymentReference(reference);
        donation.setStatus("PENDING");
        donation.setCreatedAt(LocalDateTime.now());
        return donationRepo.save(donation);
    }

    // ── Confirm Donation ──────────────────────────────────────────────────────

    public Donation confirmDonation(Long donationId) {
        Donation donation = donationRepo.findById(donationId)
                .orElseThrow(() -> new RuntimeException("Donation not found: " + donationId));
        donation.setStatus("SUCCEEDED");
        donation.setCompletedAt(LocalDateTime.now());
        return donationRepo.save(donation);
    }

    // ── Razorpay Signature Verification (Frontend-triggered) ──────────────────

    /**
     * Verifies Razorpay payment signature using HMAC-SHA256.
     * The signed body is: orderId + "|" + paymentId
     */
    public boolean verifyRazorpaySignature(String orderId, String paymentId, String signature) {
        try {
            String payload = orderId + "|" + paymentId;
            String computed = hmacSha256(payload, razorpayKeySecret);
            return computed.equalsIgnoreCase(signature);
        } catch (Exception e) {
            return false;
        }
    }

    // ── Razorpay Webhook Signature Verification ───────────────────────────────

    /**
     * Verifies Razorpay webhook signature using HMAC-SHA256 with webhook secret.
     */
    public boolean verifyWebhookSignature(String payload, String signature) {
        try {
            String secret = razorpayWebhookSecret.isEmpty() ? razorpayKeySecret : razorpayWebhookSecret;
            String computed = hmacSha256(payload, secret);
            return computed.equalsIgnoreCase(signature);
        } catch (Exception e) {
            return false;
        }
    }

    /**
     * Processes Razorpay webhook payload.
     * Finds the donation by payment_id reference and marks it SUCCEEDED.
     */
    public void processWebhookPayload(String rawPayload) {
        try {
            JSONObject payload  = new JSONObject(rawPayload);
            String event        = payload.optString("event", "");

            if ("payment.captured".equals(event) || "order.paid".equals(event)) {
                JSONObject paymentEntity;
                if (payload.has("payload")) {
                    paymentEntity = payload.getJSONObject("payload")
                            .getJSONObject("payment")
                            .getJSONObject("entity");
                } else {
                    return;
                }
                String paymentId = paymentEntity.getString("id");

                // Find pending donation by payment reference and confirm it
                Optional<Donation> optDonation = donationRepo
                        .findAll()
                        .stream()
                        .filter(d -> paymentId.equals(d.getPaymentReference()) && "PENDING".equals(d.getStatus()))
                        .findFirst();

                optDonation.ifPresent(d -> {
                    d.setStatus("SUCCEEDED");
                    d.setCompletedAt(LocalDateTime.now());
                    donationRepo.save(d);
                });
            }
        } catch (Exception e) {
            throw new RuntimeException("Failed to process webhook payload: " + e.getMessage(), e);
        }
    }

    // ── Queries ───────────────────────────────────────────────────────────────

    public List<Donation> getDonationsByUser(String username) {
        return donationRepo.findByDonorUsernameOrderByCreatedAtDesc(username);
    }

    public Map<String, Object> getLeaderboard() {
        List<Object[]> raw = donationRepo.findTopDonors();
        Map<String, Object> result = new HashMap<>();
        result.put("topDonors", raw.stream().map(r -> Map.of(
                "username", r[0],
                "totalAmount", r[1]
        )).toList());
        return result;
    }

    public Map<String, Object> getGlobalStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalRaised", donationRepo.sumSucceededAmount());
        stats.put("totalDonors", donationRepo.countDistinctDonors());
        stats.put("totalDonations", donationRepo.countByStatus("SUCCEEDED"));
        return stats;
    }

    // ── Helpers ───────────────────────────────────────────────────────────────

    private String hmacSha256(String data, String secret) throws Exception {
        Mac mac = Mac.getInstance("HmacSHA256");
        SecretKeySpec keySpec = new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8), "HmacSHA256");
        mac.init(keySpec);
        byte[] hash = mac.doFinal(data.getBytes(StandardCharsets.UTF_8));
        return HexFormat.of().formatHex(hash);
    }
}
