package com.example.travelmemories.services;

import com.example.travelmemories.dto.CommentAddDto;
import com.example.travelmemories.models.Comment;
import com.example.travelmemories.models.Post;
import com.example.travelmemories.repositories.CommentRepository;
import com.example.travelmemories.repositories.PostRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CommentService {

    private final CommentRepository commentRepository;
    private final PostRepository postRepository;

    public Comment addComment(Long postId, CommentAddDto dto) {
        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new RuntimeException("Post not found"));

        Comment comment = new Comment();

        comment.setUserId(dto.getUserId());
        comment.setUsername(dto.getUsername());

        comment.setText(dto.getText());
        comment.setDate(LocalDateTime.now());
        comment.setPost(post);

        return commentRepository.save(comment);
    }

    public List<Comment> getCommentsByPostId(Long postId) {
        return commentRepository.findByPostId(postId);
    }
}