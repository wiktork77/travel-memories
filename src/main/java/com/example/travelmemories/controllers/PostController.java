
package com.example.travelmemories.controllers;

import com.example.travelmemories.dto.PostAddDto;
import com.example.travelmemories.models.Post;
import com.example.travelmemories.services.PostService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/posts")
@RequiredArgsConstructor
public class PostController {

    private final PostService postService;

    @GetMapping
    public ResponseEntity<List<Post>> getAllPosts() {
        return ResponseEntity.ok(postService.getAllPosts());
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Post> createPost(
            @RequestPart("data") PostAddDto dto,
            @RequestPart("file") MultipartFile file) {
        return new ResponseEntity<>(postService.createPost(dto, file), HttpStatus.CREATED);
    }
}
