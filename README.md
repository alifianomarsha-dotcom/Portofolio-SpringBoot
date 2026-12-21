# Portofolio Web Spring Boot & RESTful API
Repositori: https://github.com/alifianomarsha-dotcom/Portofolio-SpringBoot

Aplikasi portofolio pribadi berbasis **Spring Boot**, **Thymeleaf**, dan **RESTful API** untuk mata kuliah Pemrograman Terapan (Semester 3).

## Prasyarat
- Java 21
- Maven (atau gunakan Maven Wrapper `mvnw` / `mvnw.cmd` yang tersedia)
- HTTPie untuk pengujian endpoint API

## Cara Menjalankan Aplikasi
Masuk ke folder `demo-portofolio` (yang berisi `pom.xml`), lalu jalankan perintah berikut:

**Windows:**
```bash
mvnw.cmd spring-boot:run
```

**Linux / macOS:**
```bash
./mvnw spring-boot:run
```

Buka browser dan akses: `http://localhost:8080/`

## Daftar Endpoint
| Metode | Endpoint | Fungsi | Status |
| :--- | :--- | :--- | :--- |
| GET | `/` | Menampilkan halaman HTML portofolio | 200 |
| GET | `/api/profile` | Menampilkan data profil | 200 |
| GET | `/api/skills` | Menampilkan daftar keahlian | 200 |
| GET | `/api/projects` | Menampilkan daftar proyek | 200 |
| GET | `/api/projects/{id}` | Menampilkan detail satu proyek | 200 / 404 |
| POST | `/api/projects` | Menambah proyek baru | 201 / 400 |
| PUT | `/api/projects/{id}` | Mengubah data proyek | 200 / 404 |
| DELETE | `/api/projects/{id}` | Menghapus proyek | 204 / 404 |
| POST | `/api/contact` | Menerima pesan dari formulir kontak | 201 / 400 |

## Pengujian dengan HTTPie
```bash
# Membaca data
http --print=hb GET :8080/
http GET :8080/api/profile
http GET :8080/api/skills
http GET :8080/api/projects
http GET :8080/api/projects/1

# Menambah, mengubah, dan menghapus
http POST :8080/api/projects judul="Sistem Absensi" deskripsi="Absensi berbasis web" teknologi="Spring Boot"
http PUT :8080/api/projects/1 judul="Judul Baru" deskripsi="Diperbarui" teknologi="Java"
http DELETE :8080/api/projects/1
http POST :8080/api/contact nama="Budi" email="budi@example.com" pesan="Halo"

# Uji kasus gagal (404 dan 400)
http GET :8080/api/projects/999
http POST :8080/api/contact nama="" email="salah" pesan=""
```

## Kustomisasi Data Diri
1. Buka `src/main/java/com/example/demo/service/PortfolioService.java` untuk mengganti nama, NIM, program studi, email, GitHub, pendidikan, keahlian, dan proyek.
2. Untuk mengganti foto profil, simpan foto Anda di `src/main/resources/static/images/` lalu sesuaikan path `foto` di `PortfolioService.java`.
