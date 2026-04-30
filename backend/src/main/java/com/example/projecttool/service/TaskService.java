package com.example.projecttool.service;

import com.example.projecttool.model.Project;
import com.example.projecttool.model.Task;
import com.example.projecttool.repository.ProjectRepository;
import com.example.projecttool.repository.TaskRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TaskService {
    private final TaskRepository taskRepo;
    private final ProjectRepository projectRepo;

    public TaskService(TaskRepository taskRepo, ProjectRepository projectRepo) {
        this.taskRepo = taskRepo;
        this.projectRepo = projectRepo;
    }

    public List<Task> list(Long projectId) {
        if (projectId != null) {
            return taskRepo.findByProjectId(projectId);
        }
        return taskRepo.findAll();
    }

    public Task create(Task task, Long projectId) {
        if (projectId != null) {
            Project project = projectRepo.findById(projectId)
                    .orElseThrow(() -> new RuntimeException("Project not found"));
            task.setProject(project);
        }
        return taskRepo.save(task);
    }

    public Optional<Task> findById(Long id) {
        return taskRepo.findById(id);
    }

    public Task update(Long id, Task updatedTask) {
        return taskRepo.findById(id)
                .map(existing -> {
                    existing.setTitle(updatedTask.getTitle());
                    existing.setDescription(updatedTask.getDescription());
                    existing.setAssignee(updatedTask.getAssignee());
                    existing.setStatus(updatedTask.getStatus());
                    existing.setDueDate(updatedTask.getDueDate());
                    return taskRepo.save(existing);
                })
                .orElseThrow(() -> new RuntimeException("Task not found"));
    }

    public void delete(Long id) {
        taskRepo.deleteById(id);
    }
}
