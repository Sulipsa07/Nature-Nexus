package com.naturenexus.community.service;

import com.naturenexus.community.model.Comment;
import com.naturenexus.community.model.Post;
import com.naturenexus.community.model.PostLike;
import com.naturenexus.community.repository.CommentRepository;
import com.naturenexus.community.repository.PostLikeRepository;
import com.naturenexus.community.repository.PostRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class PostServiceImpl implements PostService {

    @Autowired private PostRepository postRepo;
    @Autowired private CommentRepository commentRepo;
    @Autowired private PostLikeRepository likeRepo;

    @Override
    public Page<Post> getPosts(Pageable pageable, String category, String search) {
        if (search != null && !search.isBlank()) {
            return postRepo.findByContentContainingIgnoreCaseOrTagsContainingIgnoreCase(search, search, pageable);
        }
        if (category != null && !category.isBlank()) {
            return postRepo.findByCategory(category, pageable);
        }
        return postRepo.findAll(pageable);
    }

    @Override
    public Post getPostById(Long id) {
        return postRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Post not found: " + id));
    }

    @Override
    public Post createPost(Post post) {
        post.setCreatedAt(LocalDateTime.now());
        return postRepo.save(post);
    }

    @Override
    public void deletePost(Long id, String username) {
        Post post = getPostById(id);
        if (!post.getAuthorUsername().equals(username)) {
            throw new RuntimeException("Not authorized to delete this post");
        }
        postRepo.delete(post);
    }

    @Override
    @Transactional
    public boolean toggleLike(Long postId, String username) {
        Post post = getPostById(postId);
        Optional<PostLike> existing = likeRepo.findByPostAndUsername(post, username);
        if (existing.isPresent()) {
            likeRepo.delete(existing.get());
            post.setLikeCount(Math.max(0, post.getLikeCount() - 1));
            postRepo.save(post);
            return false; // unliked
        } else {
            likeRepo.save(new PostLike(post, username));
            post.setLikeCount(post.getLikeCount() + 1);
            postRepo.save(post);
            return true; // liked
        }
    }

    @Override
    public List<Comment> getComments(Long postId) {
        Post post = getPostById(postId);
        return commentRepo.findByPostOrderByCreatedAtAsc(post);
    }

    @Override
    public Comment addComment(Long postId, String username, String content) {
        Post post = getPostById(postId);
        Comment comment = new Comment();
        comment.setPost(post);
        comment.setAuthorUsername(username);
        comment.setContent(content);
        comment.setCreatedAt(LocalDateTime.now());
        return commentRepo.save(comment);
    }

    @Override
    public void deleteComment(Long commentId, String username) {
        Comment comment = commentRepo.findById(commentId)
                .orElseThrow(() -> new RuntimeException("Comment not found: " + commentId));
        if (!comment.getAuthorUsername().equals(username)) {
            throw new RuntimeException("Not authorized to delete this comment");
        }
        commentRepo.delete(comment);
    }
}
