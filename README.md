# Aplikasi Data Pribadi

Aplikasi Manajemen Data Pribadi *(Personal Data Manager)* dua arah yang terdiri dari **Java Spring Boot Backend** terintegrasi dengan basis data H2, dan **Frontend Murni HTML/JS** bervisualisasi model antarmuka *Enterprise Dashboard Classic*.

## 🚀 Fitur Utama
* **Database Mandiri (Embedded):** Tidak perlu menginstal database MySQL spesifik karena sudah disertakan mesin database dalam-memori tipe H2 di Spring Boot.
* **Integrasi SPA jQuery:** Perubahan status (Add, Detail, Edit, Delete) bekerja murni via AJAX tanpa perlu *reload* di browser.
* **UI Native Desktop-style:** Format tampilan di-render menggunakan struktur *grid* dan kolom bergaya tabel manajemen data formal yang profesional.
* **Filter Ganda Cerdas:** Kotak pencarian NIK dan Nama Lengkap bekerja secara asinkronus ke server HTTP.

---

## 💻 Panduan Instalasi & Eksekusi

Aplikasi ini dibagi agar independen *(Decoupled Architecture)* jadi Anda perlu menjalankan aplikasinya dari dua sesi berbeda.

### Langkah 1: Bootstrapping Backend Java (Port 8080)
Pastikan Java Engine 17+ telah terinstal di dalam komputer.
1. Gunakan Terminal untuk menavigasi struktur dasar program ke direktori *backend*:
   ```bash
   cd backend
   ```
2. Jalankan _wrapper_ Maven untuk mulai kompilasi:
   ```bash
   ./mvnw spring-boot:run
   ```
   *(Aplikasi secara default menggunakan Port `8080`, pastikan tidak ada program yang membelokkan proxy dari port ini).*

### Langkah 2: Mengakses Antarmuka Pengguna
Anda tidak perlu repot mensimulasikan server Web statis, UI dibangun statis seutuhnya.
1. Temukan folder direktori proyek Anda menggunakan Explorer/Finder.
2. Navigasikan ke dalam map `frontend/`.
3. Klik Ganda (`Double Click`) pada berkas `index.html`.
4. Browser default Anda (Chrome/Firefox/Safari) akan menayangkan UI dengan utuh. Status jaringan akan langsung berpapasan dengan localhost server dari langkah 1 di atas.

---
