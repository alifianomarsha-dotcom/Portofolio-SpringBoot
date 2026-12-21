package com.example.demo.model;

import java.util.List;

public class Profile {
    private String nama;
    private String nim;
    private String programStudi;
    private String foto;
    private String deskripsi;
    private String email;
    private String github;
    private List<String> pendidikan;

    public Profile(String nama, String nim, String programStudi, String foto,
                   String deskripsi, String email, String github, List<String> pendidikan) {
        this.nama = nama;
        this.nim = nim;
        this.programStudi = programStudi;
        this.foto = foto;
        this.deskripsi = deskripsi;
        this.email = email;
        this.github = github;
        this.pendidikan = pendidikan;
    }

    public String getNama() { return nama; }
    public String getNim() { return nim; }
    public String getProgramStudi() { return programStudi; }
    public String getFoto() { return foto; }
    public String getDeskripsi() { return deskripsi; }
    public String getEmail() { return email; }
    public String getGithub() { return github; }
    public List<String> getPendidikan() { return pendidikan; }
}
