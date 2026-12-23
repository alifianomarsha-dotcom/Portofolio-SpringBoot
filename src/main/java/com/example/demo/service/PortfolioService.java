package com.example.demo.service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.concurrent.atomic.AtomicLong;

import org.springframework.stereotype.Service;

import com.example.demo.model.ContactMessage;
import com.example.demo.model.Profile;
import com.example.demo.model.Project;
import com.example.demo.model.Skill;

@Service
public class PortfolioService {

    private final Profile profile;
    private final List<Skill> skills = new ArrayList<>();
    private final List<Project> projects = new ArrayList<>();
    private final List<ContactMessage> messages = new ArrayList<>();

    private final AtomicLong projectIdGen = new AtomicLong(1);
    private final AtomicLong messageIdGen = new AtomicLong(1);

    public PortfolioService() {
        // Silakan sesuaikan data profil di bawah ini dengan data diri Anda
        this.profile = new Profile(
                "Marsha Alifiano Dafi",
                "202515062",
                "Teknologi Rekayasa Perangkat Lunak",
                "/images/profil-portofolio_Marsha.jpeg",
                "Mahasiswa semester 3 yang antusias membangun aplikasi web backend dan RESTful API menggunakan Java Spring Boot.",
                "alifianomarsha@gmail.com",
                "https://github.com/alifianomarsha-dotcom",
                List.of(
                        "Politeknik Kelapa Sawit Citra Widya Edukasi (2024 - Sekarang)",
                        "SMK Teratai Putih Global 3 Bekasi (2022 - 2025)",
                        "MTSN Satu Setu Bekasi (2019 - 2022)",
                        "SDN Cimuning 02 (2015 - 2019)",
                        "SDN Pulo 03 Jakarta (2013 - 2015)"
                        
                )
        );

        // Minimal 5 keahlian
        skills.add(new Skill(1L, "Java & Spring Boot", "Menengah"));
        skills.add(new Skill(2L, "HTML5 & CSS3", "Dasar"));
        skills.add(new Skill(3L, "Pemrograman Sistem CRUD", "Menengah"));
        skills.add(new Skill(4L, "MySQL & Basis Data", "Menengah"));
        skills.add(new Skill(5L, "Git & GitHub", "Dasar"));
        skills.add(new Skill(6L, "Microsoft Office", "Mahir"));

        // Minimal 3 proyek
        projects.add(new Project(
                projectIdGen.getAndIncrement(),
                "Sistem Informasi Inventaris Kebun",
                "Aplikasi pencatatan stok pupuk dan alat pertanian berbasis web.",
                "Java, Spring Boot, Thymeleaf"
        ));
        projects.add(new Project(
                projectIdGen.getAndIncrement(),
                "REST API Manajemen Produk Sawit",
                "Layanan backend CRUD untuk mengelola data hasil panen dan distribusi.",
                "Spring Boot, REST API, HTTPie"
        ));
        projects.add(new Project(
                projectIdGen.getAndIncrement(),
                "Website Portofolio Pribadi",
                "Halaman portofolio responsif yang terintegrasi dengan endpoint JSON.",
                "HTML, CSS, Bootstrap, Spring Boot"
         ));
        projects.add(new Project(
                projectIdGen.getAndIncrement(),
                "Sistem Operasi CRUD",
                "Sistem yang dibuat dengan metode Create, Read, Update, Delete",
                "Java"
        ));
    }

    public Profile getProfile() {
        return profile;
    }

    public List<Skill> getAllSkills() {
        return skills;
    }

    public List<Project> getAllProjects() {
        return projects;
    }

    public Optional<Project> getProjectById(Long id) {
        return projects.stream().filter(p -> p.getId().equals(id)).findFirst();
    }

    public Project addProject(Project project) {
        project.setId(projectIdGen.getAndIncrement());
        projects.add(project);
        return project;
    }

    public Optional<Project> updateProject(Long id, Project updated) {
        return getProjectById(id).map(existing -> {
            existing.setJudul(updated.getJudul());
            existing.setDeskripsi(updated.getDeskripsi());
            existing.setTeknologi(updated.getTeknologi());
            return existing;
        });
    }

    public boolean deleteProject(Long id) {
        return projects.removeIf(p -> p.getId().equals(id));
    }

    public ContactMessage saveMessage(ContactMessage message) {
        message.setId(messageIdGen.getAndIncrement());
        messages.add(message);
        return message;
    }

    public Optional<Skill> getSkillById(Long id) {
        return skills.stream()
                .filter(s -> s.getId().equals(id))
                .findFirst();
    }

    public List<ContactMessage> getAllMessages() {
        return messages;
    }

}
