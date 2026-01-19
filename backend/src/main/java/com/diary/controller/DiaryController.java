package com.diary.controller;

import com.diary.dto.AppDto;
import com.diary.model.DiaryEntry;
import com.diary.service.DiaryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/diary")
public class DiaryController {

    @Autowired
    private DiaryService diaryService;

    @GetMapping
    public ResponseEntity<List<DiaryEntry>> getAllEntries() {
        return ResponseEntity.ok(diaryService.getAllEntries());
    }

    @PostMapping
    public ResponseEntity<DiaryEntry> createEntry(@RequestBody AppDto.DiaryRequest request) {
        return ResponseEntity.ok(diaryService.createEntry(request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<DiaryEntry> updateEntry(@PathVariable String id, @RequestBody AppDto.DiaryRequest request) {
        return ResponseEntity.ok(diaryService.updateEntry(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEntry(@PathVariable String id) {
        diaryService.deleteEntry(id);
        return ResponseEntity.ok().build();
    }
}
