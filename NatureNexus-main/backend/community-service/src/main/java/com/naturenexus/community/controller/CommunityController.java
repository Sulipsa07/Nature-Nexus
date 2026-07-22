package com.naturenexus.community.controller;

import com.naturenexus.community.model.Comment;
import com.naturenexus.community.model.Post;
import com.naturenexus.community.service.PostService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/community")
public class CommunityController {

    @Autowired
    private PostService postService;

    // ── POSTS ─────────────────────────────────────────────────────────────────

    /** GET /api/community/posts?page=0&size=10&sort=createdAt&category=Plantation */
    @GetMapping("/posts")
    public ResponseEntity<Page<Post>> getAllPosts(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "createdAt") String sort,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String search) {
        PageRequest pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, sort));
        return ResponseEntity.ok(postService.getPosts(pageable, category, search));
    }

    /** GET /api/community/posts/{id} */
    @GetMapping("/posts/{id}")
    public ResponseEntity<Post> getPost(@PathVariable Long id) {
        return ResponseEntity.ok(postService.getPostById(id));
    }

    /** POST /api/community/posts — username comes from gateway-injected header */
    @PostMapping("/posts")
    public ResponseEntity<Post> createPost(
            @Valid @RequestBody Post post,
            @RequestHeader("X-Username") String username) {
        post.setAuthorUsername(username);
        return ResponseEntity.status(HttpStatus.CREATED).body(postService.createPost(post));
    }

    /** DELETE /api/community/posts/{id} */
    @DeleteMapping("/posts/{id}")
    public ResponseEntity<Void> deletePost(
            @PathVariable Long id,
            @RequestHeader("X-Username") String username) {
        postService.deletePost(id, username);
        return ResponseEntity.noContent().build();
    }

    // ── LIKES ─────────────────────────────────────────────────────────────────

    /** POST /api/community/posts/{id}/like — toggle like */
    @PostMapping("/posts/{id}/like")
    public ResponseEntity<Map<String, Object>> toggleLike(
            @PathVariable Long id,
            @RequestHeader("X-Username") String username) {
        boolean liked = postService.toggleLike(id, username);
        Post post = postService.getPostById(id);
        return ResponseEntity.ok(Map.of("liked", liked, "likeCount", post.getLikeCount()));
    }

    // ── COMMENTS ─────────────────────────────────────────────────────────────

    /** GET /api/community/posts/{postId}/comments */
    @GetMapping("/posts/{postId}/comments")
    public ResponseEntity<?> getComments(@PathVariable Long postId) {
        return ResponseEntity.ok(postService.getComments(postId));
    }

    /** POST /api/community/posts/{postId}/comments */
    @PostMapping("/posts/{postId}/comments")
    public ResponseEntity<Comment> addComment(
            @PathVariable Long postId,
            @RequestBody Map<String, String> body,
            @RequestHeader("X-Username") String username) {
        String content = body.get("content");
        Comment comment = postService.addComment(postId, username, content);
        return ResponseEntity.status(HttpStatus.CREATED).body(comment);
    }

    /** DELETE /api/community/comments/{commentId} */
    @DeleteMapping("/comments/{commentId}")
    public ResponseEntity<Void> deleteComment(
            @PathVariable Long commentId,
            @RequestHeader("X-Username") String username) {
        postService.deleteComment(commentId, username);
        return ResponseEntity.noContent().build();
    }

    // ── SEARCH ────────────────────────────────────────────────────────────────

    /** GET /api/community/search?q=plantation */
    @GetMapping("/search")
    public ResponseEntity<Page<Post>> searchPosts(
            @RequestParam String q,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        PageRequest pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "createdAt"));
        return ResponseEntity.ok(postService.getPosts(pageable, null, q));
    }
}
