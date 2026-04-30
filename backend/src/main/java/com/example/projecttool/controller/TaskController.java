package com.example.projecttool.controller;

import com.example.projecttool.model.Task;
import com.example.projecttool.service.TaskService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tasks")
@CrossOrigin(origins = "http://localhost:3000")
public class TaskController {
    private final TaskService service;

    public TaskController(TaskService service) {
        this.service = service;
    }

    // --- Get all tasks or tasks for a specific project ---
    @GetMapping
    public List<Task> list(@RequestParam(required = false) Long projectId) {
        return service.list(projectId);
    }

    // --- Create a new task ---
    @PostMapping
    public Task create(@RequestBody Task task, @RequestParam(required = false) Long projectId) {
        return service.create(task, projectId);
    }

    // --- Update task ---
    @PutMapping("/{id}")
    public ResponseEntity<Task> update(@PathVariable Long id, @RequestBody Task updatedTask) {
        Task task = service.update(id, updatedTask);
        return ResponseEntity.ok(task);
    }

    // --- Delete a task ---
    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.ok().build();
    }
}
