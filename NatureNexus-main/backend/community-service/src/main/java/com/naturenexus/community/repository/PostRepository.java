package com.naturenexus.community.repository;

import com.naturenexus.community.model.Post;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PostRepository extends JpaRepository<Post, Long> {
    Page<Post> findByCategory(String category, Pageable pageable);
    Page<Post> findByContentContainingIgnoreCaseOrTagsContainingIgnoreCase(
            String content, String tags, Pageable pageable);
    Page<Post> findByAuthorUsername(String username, Pageable pageable);
}
