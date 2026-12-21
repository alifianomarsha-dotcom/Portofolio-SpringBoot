package com.example.demo.model;

public class Skill {
    private Long id;
    private String nama;
    private String tingkat;

    public Skill(Long id, String nama, String tingkat) {
        this.id = id;
        this.nama = nama;
        this.tingkat = tingkat;
    }

    public Long getId() { return id; }
    public String getNama() { return nama; }
    public String getTingkat() { return tingkat; }
}
