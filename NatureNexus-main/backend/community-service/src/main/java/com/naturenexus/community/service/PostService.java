package com.naturenexus.community.service;

import com.naturenexus.community.model.Comment;
import com.naturenexus.community.model.Post;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface PostService {
    Page<Post> getPosts(Pageable pageable, String category, String search);
    Post getPostById(Long id);
    Post createPost(Post post);
    void deletePost(Long id, String username);
    boolean toggleLike(Long postId, String username);
    List<Comment> getComments(Long postId);
    Comment addComment(Long postId, String username, String content);
    void deleteComment(Long commentId, String username);
}
