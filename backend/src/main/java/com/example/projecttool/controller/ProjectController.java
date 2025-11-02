package com.example.projecttool.controller;

import com.example.projecttool.model.Project;
import com.example.projecttool.service.ProjectService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/projects")
@CrossOrigin (origins = "http://localhost:3000")

public class ProjectController {
    private final ProjectService service;

    public ProjectController(ProjectService service) { this.service = service; }

    @GetMapping
public ResponseEntity<List<Project>> list() {
    List<Project> projects = service.list();
    return ResponseEntity.ok(projects);
}


    @PostMapping
    public Project create(@RequestBody Project p) { return service.create(p); }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.ok().build();
    }
}
