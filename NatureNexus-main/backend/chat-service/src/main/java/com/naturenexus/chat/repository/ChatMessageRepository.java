package com.naturenexus.chat.repository;

import com.naturenexus.chat.model.ChatMessage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ChatMessageRepository extends JpaRepository<ChatMessage, Long> {

    /**
     * Full conversation between two users (bidirectional), ordered by sentAt.
     */
    @Query("""
        SELECT m FROM ChatMessage m
        WHERE (m.sender = :u1 AND m.recipient = :u2)
           OR (m.sender = :u2 AND m.recipient = :u1)
        ORDER BY m.sentAt ASC
    """)
    List<ChatMessage> findConversation(@Param("u1") String u1, @Param("u2") String u2);

    long countByRecipientAndReadFalse(String recipient);

    List<ChatMessage> findBySenderAndRecipientAndReadFalse(String sender, String recipient);

    /**
     * All distinct users the given user has exchanged messages with.
     */
    @Query("""
        SELECT DISTINCT CASE
            WHEN m.sender = :username THEN m.recipient
            ELSE m.sender
        END
        FROM ChatMessage m
        WHERE m.sender = :username OR m.recipient = :username
    """)
    List<String> findDistinctChatPartners(@Param("username") String username);
}
