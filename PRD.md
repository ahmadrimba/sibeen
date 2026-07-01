# Product Requirements Document (PRD)

## Website Sibeen – Shoes Clean & Treatment

**Versi:** 2.0
**Tanggal:** Juli 2026
**Project:** Website Digitalisasi Jasa Laundry Sepatu "Sibeen"

---

# 1. Ringkasan Produk

## Nama Produk

**Sibeen – Shoes Clean & Treatment**

## Deskripsi Produk

Sibeen merupakan platform berbasis website yang dirancang untuk mendigitalisasi proses bisnis jasa laundry sepatu. Sistem ini memungkinkan pelanggan melakukan pemesanan layanan secara online, memantau status pengerjaan secara real-time, melihat informasi layanan dan harga, serta melakukan pembayaran tanpa harus datang langsung ke outlet.

Selain itu, sistem menyediakan Dashboard Admin yang digunakan untuk mengelola pelanggan, layanan, pesanan, pembayaran, laporan transaksi, serta memonitor seluruh aktivitas operasional laundry.

---

# 2. Latar Belakang

Sebagian besar usaha laundry sepatu masih menggunakan pencatatan manual melalui buku ataupun komunikasi melalui WhatsApp. Metode tersebut menimbulkan berbagai kendala, antara lain:

* Data pelanggan mudah hilang.
* Kesulitan mencari riwayat pesanan.
* Pelanggan tidak mengetahui progres pengerjaan.
* Admin harus menjawab pertanyaan status secara berulang.
* Sulit membuat laporan transaksi.
* Tidak tersedia estimasi waktu penyelesaian.

Digitalisasi proses bisnis diperlukan agar pelayanan menjadi lebih cepat, akurat, dan efisien.

---

# 3. Tujuan Produk

Website Sibeen dikembangkan untuk:

* Mempermudah pelanggan melakukan pemesanan layanan secara online.
* Menampilkan status pengerjaan secara real-time.
* Mengurangi pencatatan manual.
* Mempermudah pengelolaan data pelanggan dan pesanan.
* Mempermudah pembuatan laporan transaksi.
* Meningkatkan kualitas pelayanan kepada pelanggan.

---

# 4. Target Pengguna

## Pelanggan

### Karakteristik

* Usia 17–40 tahun
* Mahasiswa
* Karyawan
* Komunitas sneakers
* Pecinta fashion

### Kebutuhan

* Booking online
* Melihat harga layanan
* Tracking pesanan
* Estimasi selesai
* Riwayat transaksi

---

## Admin

### Karakteristik

* Owner laundry
* Kasir
* Karyawan operasional

### Kebutuhan

* Mengelola pesanan
* Mengelola layanan
* Mengelola pelanggan
* Mengelola pembayaran
* Melihat laporan
* Memperbarui status pengerjaan

---

# 5. Permasalahan

## Pelanggan

* Tidak mengetahui harga layanan.
* Tidak mengetahui status pengerjaan.
* Harus menghubungi admin melalui WhatsApp.
* Tidak mengetahui estimasi selesai.

## Admin

* Data pelanggan tidak terorganisir.
* Sulit mencari data lama.
* Sulit membuat laporan.
* Sulit memantau seluruh pesanan.

---

# 6. Solusi

Website menyediakan fitur:

* Booking Online
* Tracking Pesanan
* Dashboard Admin
* Manajemen Pelanggan
* Manajemen Layanan
* Manajemen Pembayaran
* Laporan Transaksi
* Notifikasi Status
* Riwayat Status
* Upload Foto Sebelum & Sesudah Cleaning

---

# 7. User Persona

## Persona 1

**Nama:** Rimba

**Umur:** 21 Tahun

**Pekerjaan:** Mahasiswa

### Goals

* Booking tanpa datang ke outlet.
* Mengetahui progres pengerjaan.

### Pain Points

* Sulit mengetahui status laundry.
* Harus bertanya melalui WhatsApp.

---

## Persona 2

**Nama:** Budi

**Umur:** 34 Tahun

**Pekerjaan:** Owner Laundry

### Goals

* Mengelola pesanan secara cepat.
* Membuat laporan otomatis.

### Pain Points

* Banyak pesanan.
* Sulit mencari data pelanggan.
* Laporan masih manual.

---

# 8. Business Process

## Sebelum Sistem

Pelanggan datang → Menanyakan harga → Admin mencatat di buku → Sepatu dicuci → Pelanggan bertanya melalui WhatsApp → Pesanan selesai.

## Setelah Sistem

Booking Online → Admin menerima pesanan → Status diperbarui → Pelanggan melakukan tracking → Pembayaran → Pesanan selesai.

---

# 9. User Flow

## Pelanggan

Home → Layanan → Booking → Isi Data → Pilih Layanan → Konfirmasi → Mendapatkan Kode Pesanan → Tracking → Pembayaran → Pesanan Selesai.

## Admin

Login → Dashboard → Kelola Pesanan → Update Status → Kelola Pembayaran → Cetak Laporan → Logout.

---

# 10. Sitemap

Home

* Tentang
* Layanan
* Booking
* Tracking
* FAQ
* Kontak
* Login

Dashboard Admin

* Dashboard
* Pesanan
* Pelanggan
* Layanan
* Pembayaran
* Laporan
* Pengaturan
* Logout

---

# 11. Fitur Utama

## Landing Page

* Hero Section
* Banner Promosi
* Statistik
* Daftar Layanan
* Cara Kerja
* Testimoni
* FAQ
* Footer

## Booking Online

Input:

* Nama
* Nomor HP
* Jenis Sepatu
* Merk
* Warna
* Kondisi
* Layanan
* Catatan
* Upload Foto Sepatu

Output:

* Kode Pesanan Otomatis

---

## Tracking Pesanan

Input:

Kode Pesanan

Output:

* Booking Dibuat
* Menunggu Konfirmasi
* Sepatu Diterima
* Antrian
* Cleaning
* Drying
* Treatment
* Quality Check
* Packing
* Siap Diambil
* Selesai

---

## Dashboard Admin

Menu:

* Dashboard
* Pesanan
* Pelanggan
* Layanan
* Kategori
* Pembayaran
* Laporan
* Pengaturan

---

# 12. Hak Akses

## Pelanggan

* Melihat layanan
* Booking
* Tracking
* Melihat FAQ
* Riwayat Pesanan

## Admin

* Login
* CRUD Pesanan
* CRUD Pelanggan
* CRUD Layanan
* CRUD Pembayaran
* Update Status
* Upload Foto Hasil
* Cetak PDF
* Export Excel

---

# 13. Status Pesanan

Booking Dibuat

↓

Menunggu Konfirmasi

↓

Sepatu Diterima

↓

Antrian

↓

Cleaning

↓

Drying

↓

Treatment

↓

Quality Check

↓

Packing

↓

Siap Diambil

↓

Selesai

---

# 14. Halaman Website

## Home

* Hero
* Banner
* Statistik
* Layanan
* Cara Kerja
* Testimoni
* FAQ

## Layanan

* Deep Cleaning
* Fast Cleaning
* Repaint
* Whitening
* Unyellowing
* Recolor
* Waterproof

## Booking

Form Booking

## Tracking

Tracking berdasarkan kode pesanan.

## Login

Login Admin.

## Dashboard

Menampilkan:

* Total Pesanan
* Pendapatan
* Pelanggan
* Pesanan Hari Ini
* Grafik Transaksi

---

# 15. Functional Requirement

| Kode   | Deskripsi                    |
| ------ | ---------------------------- |
| FR-001 | Pelanggan melihat layanan    |
| FR-002 | Pelanggan melakukan booking  |
| FR-003 | Sistem membuat kode otomatis |
| FR-004 | Admin login                  |
| FR-005 | Admin mengubah status        |
| FR-006 | Pelanggan tracking pesanan   |
| FR-007 | Admin mencetak laporan       |
| FR-008 | Admin mengelola layanan      |
| FR-009 | Admin mengelola pelanggan    |
| FR-010 | Admin logout                 |
| FR-011 | Upload foto sepatu           |
| FR-012 | Upload hasil cleaning        |
| FR-013 | Riwayat status pesanan       |
| FR-014 | Export PDF                   |
| FR-015 | Export Excel                 |

---

# 16. Non Functional Requirement

## Keamanan

* Login Authentication
* Password Hashing
* Session Management
* CSRF Protection
* Validasi Input

## Performance

* Loading kurang dari 3 detik.
* Optimasi database.
* Caching halaman.

## Responsif

* Desktop
* Tablet
* Mobile

## Browser

* Chrome
* Firefox
* Edge
* Safari

---

# 17. Desain Database

Tabel utama:

* users
* customers
* services
* categories
* orders
* order_status
* payments
* testimonials
* settings

---

# 18. API (Jika Menggunakan Laravel)

* POST /login
* POST /booking
* GET /tracking/{kode}
* GET /services
* GET /dashboard
* PUT /orders/{id}
* DELETE /orders/{id}

---

# 19. Validasi Data

Booking:

* Nama wajib diisi.
* Nomor HP minimal 10 digit.
* Merk wajib diisi.
* Jenis sepatu wajib dipilih.
* Layanan wajib dipilih.

Tracking:

* Kode pesanan wajib diisi.

Login:

* Email wajib valid.
* Password minimal 8 karakter.

---

# 20. Error Handling

Booking gagal:

* Nama belum diisi.
* Nomor HP tidak valid.
* Layanan belum dipilih.

Tracking:

* Kode pesanan tidak ditemukan.

Login:

* Email atau password salah.

---

# 21. Dashboard Analytics

Dashboard menampilkan:

* Total Pesanan
* Total Pelanggan
* Pendapatan Hari Ini
* Pendapatan Bulan Ini
* Pesanan Diproses
* Pesanan Selesai
* Grafik Pendapatan
* Grafik Layanan Terlaris

---

# 22. Metode Pembayaran

* QRIS
* Transfer Bank
* Tunai

Status pembayaran:

* Belum Bayar
* Menunggu Verifikasi
* Lunas

---

# 23. Estimasi Pengerjaan

| Layanan       | Estimasi |
| ------------- | -------- |
| Fast Cleaning | 1 Hari   |
| Deep Cleaning | 2–3 Hari |
| Whitening     | 2 Hari   |
| Repaint       | 5 Hari   |
| Recolor       | 5 Hari   |
| Waterproof    | 1 Hari   |

---

# 24. Riwayat Status

Contoh:

08.00 – Booking Dibuat

09.15 – Pesanan Diterima

09.45 – Cleaning

12.00 – Drying

15.00 – Quality Check

16.00 – Packing

17.00 – Siap Diambil

---

# 25. Teknologi

Frontend

* HTML5
* CSS3
* JavaScript (ES6)
* Bootstrap / Tailwind CSS

Backend

* Laravel 12

Database

* MySQL

Server

* Apache (XAMPP)

Editor

* Visual Studio Code

Version Control

* GitHub

---

# 26. UI/UX Style Guide

Primary : #2563EB

Secondary : #1E3A8A

Background : #F8FAFC

Success : #22C55E

Danger : #EF4444

Text : #1F2937

Font:

* Poppins

Border Radius:

* 20px

Shadow:

* Soft Shadow

Icons:

* Heroicons
* Font Awesome

---

# 27. Timeline

| Minggu | Aktivitas                |
| ------ | ------------------------ |
| 1      | Analisis kebutuhan & PRD |
| 2      | UI/UX Design             |
| 3      | Frontend Development     |
| 4      | Backend Development      |
| 5      | Integrasi Database       |
| 6      | Testing & Bug Fixing     |
| 7      | Deployment               |
| 8      | Dokumentasi & Presentasi |

---

# 28. Success Metrics

* Minimal 90% fitur berjalan sesuai kebutuhan.
* Waktu muat halaman utama kurang dari 3 detik.
* Website responsif pada desktop, tablet, dan mobile.
* Tingkat keberhasilan pemesanan online mencapai minimal 95%.
* Pelanggan dapat melakukan tracking secara real-time tanpa bantuan admin.
* Admin dapat mengelola pesanan dan menghasilkan laporan secara lebih efisien.
* Tingkat kepuasan pengguna minimal 85% berdasarkan hasil pengujian (User Acceptance Testing/UAT).
