package com.example.travelmemories.services;

import com.example.travelmemories.dto.PostAddDto;
import com.example.travelmemories.models.Comment;
import com.example.travelmemories.models.Post;
import com.example.travelmemories.repositories.PostRepository;
import com.example.travelmemories.services.storage.StorageService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PostService {

    private final PostRepository postRepository;
    private final StorageService storageService;

    public List<Post> getAllPosts() {
        return postRepository.findAllByOrderByCreatedAtDesc();
    }

    public Post createPost(PostAddDto dto, MultipartFile file) {
        String imageUrl = storageService.saveFile(file);

        Post post = new Post();
        post.setContent(dto.getContent());
        post.setImageUrl(imageUrl);

        post.setUserId(dto.getUserId());
        post.setUsername(dto.getUsername());

        return postRepository.save(post);
    }
}