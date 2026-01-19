package com.diary.repository;

import com.diary.model.Task;
import com.diary.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TaskRepository extends JpaRepository<Task, String> {
    List<Task> findByUserOrderByDueDateAsc(User user);
}
