package com.diary.service;

import com.diary.dto.AppDto;
import com.diary.model.DiaryEntry;
import com.diary.model.User;
import com.diary.repository.DiaryEntryRepository;
import com.diary.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DiaryService {

    @Autowired
    private DiaryEntryRepository diaryEntryRepository;

    @Autowired
    private UserRepository userRepository;

    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
    }

    public List<DiaryEntry> getAllEntries() {
        return diaryEntryRepository.findByUserOrderByDateDesc(getCurrentUser());
    }

    public DiaryEntry createEntry(AppDto.DiaryRequest request) {
        DiaryEntry entry = new DiaryEntry();
        entry.setTitle(request.getTitle());
        entry.setContent(request.getContent());
        entry.setDate(request.getDate());
        entry.setUser(getCurrentUser());
        return diaryEntryRepository.save(entry);
    }

    public DiaryEntry updateEntry(String id, AppDto.DiaryRequest request) {
        DiaryEntry entry = diaryEntryRepository.findById(id).orElseThrow(() -> new RuntimeException("Entry not found"));
        if (!entry.getUser().getId().equals(getCurrentUser().getId())) {
            throw new RuntimeException("Unauthorized");
        }
        entry.setTitle(request.getTitle());
        entry.setContent(request.getContent());
        // Date might not be updatable or optional, assuming updatable
        if (request.getDate() != null) entry.setDate(request.getDate());
        return diaryEntryRepository.save(entry);
    }

    public void deleteEntry(String id) {
        DiaryEntry entry = diaryEntryRepository.findById(id).orElseThrow(() -> new RuntimeException("Entry not found"));
        if (!entry.getUser().getId().equals(getCurrentUser().getId())) {
            throw new RuntimeException("Unauthorized");
        }
        diaryEntryRepository.delete(entry);
    }
}
