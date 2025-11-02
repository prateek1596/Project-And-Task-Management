package com.example.projecttool.service;

import com.example.projecttool.model.Project;
import com.example.projecttool.model.Task;
import com.example.projecttool.repository.ProjectRepository;
import com.example.projecttool.repository.TaskRepository;
import org.springframework.stereotype.Service;

import java.util.List;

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

    public void delete(Long id) {
        taskRepo.deleteById(id);
    }
}
