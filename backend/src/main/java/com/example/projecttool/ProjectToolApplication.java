package com.example.projecttool;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.boot.CommandLineRunner;

import com.example.projecttool.model.Project;
import com.example.projecttool.model.Task;
import com.example.projecttool.repository.ProjectRepository;
import com.example.projecttool.repository.TaskRepository;

import java.util.Arrays;

@SpringBootApplication
public class ProjectToolApplication {

    public static void main(String[] args) {
        SpringApplication.run(ProjectToolApplication.class, args);
    }

    @Bean
    public CommandLineRunner seedData(ProjectRepository projectRepo, TaskRepository taskRepo) {
        return args -> {
            if (projectRepo.count() == 0) {
                Project p1 = new Project();
                p1.setName("Website Redesign");
                p1.setDescription("Update website UI and improve accessibility");
                projectRepo.save(p1);

                Task t1 = new Task();
                t1.setTitle("Create wireframes");
                t1.setStatus("Pending");
                t1.setProject(p1);

                Task t2 = new Task();
                t2.setTitle("Implement landing page");
                t2.setStatus("In Progress");
                t2.setProject(p1);

                taskRepo.saveAll(Arrays.asList(t1, t2));
            }
        };
    }
}
