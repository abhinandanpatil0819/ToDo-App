package com.example.java_todo_application.dto;

import lombok.Data;

@Data
public class TodoRequest {
    private String title;
    private String description;
    private boolean isCompleted;
}
