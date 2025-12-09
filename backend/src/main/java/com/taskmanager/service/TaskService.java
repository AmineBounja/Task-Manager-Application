package com.taskmanager.service;

import com.taskmanager.dto.TaskDTO;
import com.taskmanager.model.Task;
import com.taskmanager.model.TaskPriority;
import com.taskmanager.model.TaskStatus;
import com.taskmanager.model.User;
import com.taskmanager.repository.TaskRepository;
import com.taskmanager.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Service for task CRUD operations
 */
@Service
public class TaskService {

    @Autowired
    private TaskRepository taskRepository;

    @Autowired
    private UserRepository userRepository;

    /**
     * Get current authenticated user
     */
    private User getCurrentUser() {
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new UsernameNotFoundException("User not found: " + username));
    }

    /**
     * Convert Task entity to DTO
     */
    private TaskDTO convertToDTO(Task task) {
        TaskDTO dto = new TaskDTO();
        dto.setId(task.getId());
        dto.setTitle(task.getTitle());
        dto.setDescription(task.getDescription());
        dto.setStatus(task.getStatus());
        dto.setPriority(task.getPriority());
        dto.setCreatedAt(task.getCreatedAt());
        dto.setUpdatedAt(task.getUpdatedAt());
        dto.setUserId(task.getUser().getId());
        return dto;
    }

    /**
     * Get all tasks for current user with optional filters
     */
    public List<TaskDTO> getAllTasks(TaskStatus status, TaskPriority priority) {
        User user = getCurrentUser();
        List<Task> tasks;

        if (status != null && priority != null) {
            tasks = taskRepository.findByUserIdAndStatusAndPriority(user.getId(), status, priority);
        } else if (status != null) {
            tasks = taskRepository.findByUserIdAndStatus(user.getId(), status);
        } else if (priority != null) {
            tasks = taskRepository.findByUserIdAndPriority(user.getId(), priority);
        } else {
            tasks = taskRepository.findByUserId(user.getId());
        }

        return tasks.stream().map(this::convertToDTO).collect(Collectors.toList());
    }

    /**
     * Get task by ID for current user
     */
    public TaskDTO getTaskById(Long id) {
        User user = getCurrentUser();
        Task task = taskRepository.findByIdAndUserId(id, user.getId())
                .orElseThrow(() -> new RuntimeException("Task not found with id: " + id));
        return convertToDTO(task);
    }

    /**
     * Create a new task
     */
    public TaskDTO createTask(TaskDTO taskDTO) {
        User user = getCurrentUser();

        Task task = new Task();
        task.setTitle(taskDTO.getTitle());
        task.setDescription(taskDTO.getDescription());
        task.setStatus(taskDTO.getStatus() != null ? taskDTO.getStatus() : TaskStatus.TODO);
        task.setPriority(taskDTO.getPriority() != null ? taskDTO.getPriority() : TaskPriority.MEDIUM);
        task.setUser(user);

        Task savedTask = taskRepository.save(task);
        return convertToDTO(savedTask);
    }

    /**
     * Update an existing task
     */
    public TaskDTO updateTask(Long id, TaskDTO taskDTO) {
        User user = getCurrentUser();

        Task task = taskRepository.findByIdAndUserId(id, user.getId())
                .orElseThrow(() -> new RuntimeException("Task not found with id: " + id));

        task.setTitle(taskDTO.getTitle());
        task.setDescription(taskDTO.getDescription());
        task.setStatus(taskDTO.getStatus());
        task.setPriority(taskDTO.getPriority());

        Task updatedTask = taskRepository.save(task);
        return convertToDTO(updatedTask);
    }

    /**
     * Delete a task
     */
    @Transactional
    public void deleteTask(Long id) {
        User user = getCurrentUser();

        Task task = taskRepository.findByIdAndUserId(id, user.getId())
                .orElseThrow(() -> new RuntimeException("Task not found with id: " + id));

        taskRepository.delete(task);
    }

    /**
     * Get task statistics for current user
     */
    public TaskStatistics getStatistics() {
        User user = getCurrentUser();
        List<Task> allTasks = taskRepository.findByUserId(user.getId());

        long todoCount = allTasks.stream().filter(t -> t.getStatus() == TaskStatus.TODO).count();
        long inProgressCount = allTasks.stream().filter(t -> t.getStatus() == TaskStatus.IN_PROGRESS).count();
        long doneCount = allTasks.stream().filter(t -> t.getStatus() == TaskStatus.DONE).count();

        long lowPriorityCount = allTasks.stream().filter(t -> t.getPriority() == TaskPriority.LOW).count();
        long mediumPriorityCount = allTasks.stream().filter(t -> t.getPriority() == TaskPriority.MEDIUM).count();
        long highPriorityCount = allTasks.stream().filter(t -> t.getPriority() == TaskPriority.HIGH).count();

        return new TaskStatistics(
                allTasks.size(),
                todoCount,
                inProgressCount,
                doneCount,
                lowPriorityCount,
                mediumPriorityCount,
                highPriorityCount);
    }

    /**
     * Inner class for task statistics
     */
    public static class TaskStatistics {
        public long total;
        public long todo;
        public long inProgress;
        public long done;
        public long lowPriority;
        public long mediumPriority;
        public long highPriority;

        public TaskStatistics(long total, long todo, long inProgress, long done,
                long lowPriority, long mediumPriority, long highPriority) {
            this.total = total;
            this.todo = todo;
            this.inProgress = inProgress;
            this.done = done;
            this.lowPriority = lowPriority;
            this.mediumPriority = mediumPriority;
            this.highPriority = highPriority;
        }
    }
}
