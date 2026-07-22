package com.naturenexus.community.model;

import jakarta.persistence.*;

@Entity
@Table(name = "post_likes",
       uniqueConstraints = @UniqueConstraint(columnNames = {"post_id", "username"}))
public class PostLike {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "post_id", nullable = false)
    private Post post;

    @Column(nullable = false)
    private String username;

    public PostLike() {}

    public PostLike(Post post, String username) {
        this.post = post;
        this.username = username;
    }

    public Long getId() { return id; }
    public Post getPost() { return post; }
    public void setPost(Post post) { this.post = post; }
    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }
}
