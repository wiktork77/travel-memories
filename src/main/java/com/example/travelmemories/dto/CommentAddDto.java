package com.example.travelmemories.dto;

import lombok.Data;

@Data
public class CommentAddDto extends AddByUserDto {
    private String text;
}
