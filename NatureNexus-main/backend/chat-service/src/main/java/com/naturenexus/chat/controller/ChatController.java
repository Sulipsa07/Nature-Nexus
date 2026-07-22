package com.naturenexus.chat.controller;

import com.naturenexus.chat.model.ChatMessage;
import com.naturenexus.chat.repository.ChatMessageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessageHeaderAccessor;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/chat")
public class ChatController {

    @Autowired private SimpMessagingTemplate messagingTemplate;
    @Autowired private ChatMessageRepository messageRepo;

    // ── WebSocket Handlers ────────────────────────────────────────────────────

    /**
     * Handles STOMP /app/chat.private
     * Persists and forwards message to /user/{recipient}/queue/messages
     */
    @MessageMapping("/chat.private")
    public void sendPrivateMessage(@Payload ChatMessage message,
                                    SimpMessageHeaderAccessor headerAccessor) {
        // Sender comes from security context in production
        message.setSentAt(LocalDateTime.now());
        messageRepo.save(message);

        // Deliver to recipient's private queue
        messagingTemplate.convertAndSendToUser(
                message.getRecipient(),
                "/queue/messages",
                message
        );
        // Echo back to sender so their UI also receives their own message
        messagingTemplate.convertAndSendToUser(
                message.getSender(),
                "/queue/messages",
                message
        );
    }

    /**
     * Typing indicator — no persistence, just broadcast
     * STOMP /app/chat.typing → /user/{recipient}/queue/typing
     */
    @MessageMapping("/chat.typing")
    public void sendTypingIndicator(@Payload Map<String, String> payload) {
        String recipient = payload.get("recipient");
        String sender = payload.get("sender");
        messagingTemplate.convertAndSendToUser(
                recipient,
                "/queue/typing",
                Map.of("sender", sender, "typing", payload.getOrDefault("typing", "true"))
        );
    }

    // ── REST Endpoints ────────────────────────────────────────────────────────

    /**
     * GET /api/chat/history?user1={u1}&user2={u2}&page=0&size=30
     * Returns message history between two users (ordered oldest→newest)
     */
    @GetMapping("/history")
    public List<ChatMessage> getHistory(
            @RequestParam String user1,
            @RequestParam String user2,
            @RequestHeader("X-Username") String requester) {
        return messageRepo.findConversation(user1, user2);
    }

    /**
     * GET /api/chat/unread?username={u}
     * Returns count of unread messages for a user
     */
    @GetMapping("/unread")
    public Map<String, Long> getUnreadCount(@RequestHeader("X-Username") String username) {
        long count = messageRepo.countByRecipientAndReadFalse(username);
        return Map.of("unread", count);
    }

    /**
     * PATCH /api/chat/read?sender={s} — mark messages from sender as read
     */
    @PatchMapping("/read")
    public Map<String, String> markAsRead(
            @RequestParam String sender,
            @RequestHeader("X-Username") String recipient) {
        List<ChatMessage> unread = messageRepo.findBySenderAndRecipientAndReadFalse(sender, recipient);
        unread.forEach(m -> m.setRead(true));
        messageRepo.saveAll(unread);
        return Map.of("status", "ok", "marked", String.valueOf(unread.size()));
    }

    /**
     * GET /api/chat/users — returns all users who have chatted with requester
     */
    @GetMapping("/users")
    public List<String> getChatUsers(@RequestHeader("X-Username") String username) {
        return messageRepo.findDistinctChatPartners(username);
    }
}
