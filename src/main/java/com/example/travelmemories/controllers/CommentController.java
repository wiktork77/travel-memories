package com.example.travelmemories.controllers;

import com.example.travelmemories.dto.CommentAddDto;
import com.example.travelmemories.models.Comment;
import com.example.travelmemories.services.CommentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/comments")
@RequiredArgsConstructor
public class CommentController {

    private final CommentService commentService;

    @GetMapping("/post/{postId}")
    public ResponseEntity<List<Comment>> getComments(@PathVariable Long postId) {
        return ResponseEntity.ok(commentService.getCommentsByPostId(postId));
    }

    @PostMapping("/post/{postId}")
    public ResponseEntity<Comment> addComment(@PathVariable Long postId, @RequestBody CommentAddDto dto) {
        return new ResponseEntity<>(commentService.addComment(postId, dto), HttpStatus.CREATED);
    }
}
