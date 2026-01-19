package com.diary.service;

import com.diary.dto.AppDto;
import com.diary.model.Task;
import com.diary.model.User;
import com.diary.repository.TaskRepository;
import com.diary.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class TaskService {

    @Autowired
    private TaskRepository taskRepository;

    @Autowired
    private UserRepository userRepository;

    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
    }

    public List<Task> getAllTasks() {
        return taskRepository.findByUserOrderByDueDateAsc(getCurrentUser());
    }

    public Task createTask(AppDto.TaskRequest request) {
        Task task = new Task();
        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());
        task.setDueDate(request.getDueDate());
        task.setPriority(request.getPriority());
        task.setCompleted(false);
        task.setUser(getCurrentUser());
        return taskRepository.save(task);
    }

    public Task updateTask(String id, Map<String, Object> updates) {
        Task task = taskRepository.findById(id).orElseThrow(() -> new RuntimeException("Task not found"));
        if (!task.getUser().getId().equals(getCurrentUser().getId())) {
            throw new RuntimeException("Unauthorized");
        }
        
        if (updates.containsKey("title")) task.setTitle((String) updates.get("title"));
        if (updates.containsKey("description")) task.setDescription((String) updates.get("description"));
        if (updates.containsKey("dueDate")) task.setDueDate(java.time.LocalDate.parse((String) updates.get("dueDate")));
        if (updates.containsKey("priority")) task.setPriority((Integer) updates.get("priority"));
        if (updates.containsKey("completed")) {
            Object completedVal = updates.get("completed");
            if (completedVal instanceof Boolean) {
                task.setCompleted((Boolean) completedVal);
            }
        }

        return taskRepository.save(task);
    }

    public void deleteTask(String id) {
        Task task = taskRepository.findById(id).orElseThrow(() -> new RuntimeException("Task not found"));
        if (!task.getUser().getId().equals(getCurrentUser().getId())) {
            throw new RuntimeException("Unauthorized");
        }
        taskRepository.delete(task);
    }
}
