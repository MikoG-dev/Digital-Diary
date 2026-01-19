package com.diary.dto;

import lombok.Data;
import java.time.LocalDate;

public class AppDto {
    @Data
    public static class DiaryRequest {
        private String title;
        private String content;
        private LocalDate date;
    }

    @Data
    public static class TaskRequest {
        private String title;
        private String description;
        private LocalDate dueDate;
        private int priority;
    }
}
