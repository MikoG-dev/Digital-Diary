package com.diary.repository;

import com.diary.model.DiaryEntry;
import com.diary.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface DiaryEntryRepository extends JpaRepository<DiaryEntry, String> {
    List<DiaryEntry> findByUserOrderByDateDesc(User user);
}
