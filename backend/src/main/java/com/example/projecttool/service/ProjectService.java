package com.example.projecttool.service;

import com.example.projecttool.model.Project;
import com.example.projecttool.repository.ProjectRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProjectService {
    private final ProjectRepository repo;

    public ProjectService(ProjectRepository repo) { this.repo = repo; }

    public List<Project> list() { return repo.findAll(); }
    public Project create(Project p) { return repo.save(p); }
    public void delete(Long id) { repo.deleteById(id); }
    
}
