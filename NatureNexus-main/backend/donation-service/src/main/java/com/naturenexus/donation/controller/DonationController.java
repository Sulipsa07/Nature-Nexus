package com.naturenexus.donation.controller;

import com.naturenexus.donation.model.Donation;
import com.naturenexus.donation.service.DonationService;
import com.razorpay.RazorpayException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;
import java.util.HashMap;

@RestController
@RequestMapping("/api/donation")
public class DonationController {

    @Autowired
    private DonationService donationService;

    /**
     * POST /api/donation/intent — Create Razorpay Order
     * Body: { "amount": 50000, "currency": "INR", "categoryId": "1", "categoryName": "..." }
     */
    @PostMapping("/intent")
    public ResponseEntity<?> createPaymentIntent(
            @RequestBody Map<String, Object> body,
            @RequestHeader("X-Username") String username) {
        try {
            long amount = Long.parseLong(body.get("amount").toString());
            String currency = body.getOrDefault("currency", "INR").toString();
            String categoryId = body.getOrDefault("categoryId", "").toString();
            Map<String, String> result = donationService.createRazorpayOrder(
                    amount, currency, username, categoryId);
            return ResponseEntity.ok(result);
        } catch (RazorpayException e) {
            return ResponseEntity.status(HttpStatus.PAYMENT_REQUIRED)
                    .body(Map.of("error", e.getMessage()));
        }
    }

    /**
     * POST /api/donation/record — Record a donation after payment confirmation
     * Body: { "categoryId", "categoryName", "amount", "currency", "paymentMethod", "reference" }
     */
    @PostMapping("/record")
    public ResponseEntity<Donation> recordDonation(
            @RequestBody Map<String, Object> body,
            @RequestHeader("X-Username") String username) {
        Donation donation = donationService.recordDonation(
                username,
                body.get("categoryId").toString(),
                body.get("categoryName").toString(),
                new BigDecimal(body.get("amount").toString()),
                body.getOrDefault("currency", "INR").toString(),
                body.get("paymentMethod").toString(),
                body.getOrDefault("reference", "").toString()
        );
        return ResponseEntity.status(HttpStatus.CREATED).body(donation);
    }

    /**
     * PATCH /api/donation/{id}/confirm — Mark donation as SUCCEEDED
     */
    @PatchMapping("/{id}/confirm")
    public ResponseEntity<Donation> confirmDonation(@PathVariable Long id) {
        return ResponseEntity.ok(donationService.confirmDonation(id));
    }

    /**
     * POST /api/donation/verify — Frontend-triggered Razorpay signature verification
     * Body: { "razorpay_order_id", "razorpay_payment_id", "razorpay_signature", "donationId" }
     */
    @PostMapping("/verify")
    public ResponseEntity<Map<String, Object>> verifyPayment(
            @RequestBody Map<String, Object> body,
            @RequestHeader("X-Username") String username) {
        try {
            String orderId    = body.get("razorpay_order_id").toString();
            String paymentId  = body.get("razorpay_payment_id").toString();
            String signature  = body.get("razorpay_signature").toString();
            Long   donationId = Long.valueOf(body.get("donationId").toString());

            boolean valid = donationService.verifyRazorpaySignature(orderId, paymentId, signature);
            if (!valid) {
                Map<String, Object> err = new HashMap<>();
                err.put("verified", false);
                err.put("message", "Invalid payment signature");
                return ResponseEntity.status(HttpStatus.PAYMENT_REQUIRED).body(err);
            }

            Donation confirmed = donationService.confirmDonation(donationId);
            Map<String, Object> result = new HashMap<>();
            result.put("verified", true);
            result.put("donationId", confirmed.getId());
            result.put("status", confirmed.getStatus());
            result.put("paymentId", paymentId);
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            Map<String, Object> err = new HashMap<>();
            err.put("verified", false);
            err.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(err);
        }
    }

    /**
     * POST /api/donation/webhook — Razorpay server-to-server webhook
     * Verifies Razorpay-Signature header, then auto-confirms the donation.
     */
    @PostMapping("/webhook")
    public ResponseEntity<String> handleWebhook(
            @RequestBody String payload,
            @RequestHeader(value = "X-Razorpay-Signature", required = false) String signature) {
        try {
            if (signature == null || signature.isEmpty()) {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Missing signature");
            }
            boolean valid = donationService.verifyWebhookSignature(payload, signature);
            if (!valid) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid webhook signature");
            }
            // Extract payment_id from payload and update donation status
            donationService.processWebhookPayload(payload);
            return ResponseEntity.ok("Webhook processed");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(e.getMessage());
        }
    }

    /** GET /api/donation/my — Current user's donation history */
    @GetMapping("/my")
    public ResponseEntity<List<Donation>> myDonations(
            @RequestHeader("X-Username") String username) {
        return ResponseEntity.ok(donationService.getDonationsByUser(username));
    }

    /** GET /api/donation/leaderboard — Top 10 donors */
    @GetMapping("/leaderboard")
    public ResponseEntity<Map<String, Object>> leaderboard() {
        return ResponseEntity.ok(donationService.getLeaderboard());
    }

    /** GET /api/donation/stats — Global totals */
    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> stats() {
        return ResponseEntity.ok(donationService.getGlobalStats());
    }
}
