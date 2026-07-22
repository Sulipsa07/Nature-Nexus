package com.naturenexus.community.repository;

import com.naturenexus.community.model.Post;
import com.naturenexus.community.model.PostLike;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface PostLikeRepository extends JpaRepository<PostLike, Long> {
    Optional<PostLike> findByPostAndUsername(Post post, String username);
    boolean existsByPostAndUsername(Post post, String username);
}
