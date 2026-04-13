package com.example.travelmemories.dto;

import lombok.Data;

@Data
public class PostAddDto extends AddByUserDto {
    private String content;
}