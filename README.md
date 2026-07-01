# Sibeen – Shoes Clean & Treatment Website

Digitalisasi Jasa Laundry Sepatu "Sibeen" berbasis web interaktif. Project ini dirancang sesuai dengan Product Requirements Document (PRD) versi 2.0.

---

## 🚀 Cara Menjalankan Aplikasi

Aplikasi ini dibangun menggunakan arsitektur **Vanilla Single Page Application (SPA)** dengan basis database berbasis **`localStorage`**. Anda memiliki 2 opsi mudah untuk membukanya:

### Opsi 1: Tanpa Instalasi (Rekomendasi Cepat)
1. Buka folder `D:\Tekno`.
2. Klik ganda (double-click) file [index.html](file:///D:/Tekno/index.html) untuk membukanya langsung di browser Chrome, Firefox, Safari, atau Edge Anda.
3. Seluruh fitur, termasuk pendaftaran pesanan baru, update status admin, dan pencarian status (tracking) akan tersinkronisasi secara instan!

### Opsi 2: Menggunakan Local Server (Vite)
Karena sistem operasi Windows membatasi eksekusi skrip PowerShell secara default, gunakan perintah `.cmd` berikut untuk menjalankan server lokal:
1. Buka terminal/command prompt di direktori project.
2. Jalankan instalasi dependensi:
   ```bash
   npm.cmd install
   ```
3. Jalankan server pembangunan lokal:
   ```bash
   npm.cmd run dev
   ```
4. Buka alamat [http://localhost:3000](http://localhost:3000) di browser Anda.

---

## 🔑 Kredensial Login Administrator

Untuk masuk ke Dashboard Admin, gunakan akun berikut:
- **Email:** `admin@sibeen.com`
- **Password:** `password123`

---

## 🌟 Fitur Utama yang Diimplementasikan

### 1. Portal Pelanggan (Customer Facing)
- **Landing Page Premium:** Dilengkapi dengan Hero Section, Banner Promosi Interaktif, Statistik Pencapaian, Galeri Layanan Unggulan, Cara Kerja Alur Laundry, Testimoni Pelanggan, dan FAQ Accordion.
- **Booking Online Form:** Pendaftaran order laundry sepatu dengan validasi input (Nama wajib diisi, Nomor HP min 10 digit, Merk wajib diisi, Jenis Sepatu wajib dipilih, Layanan wajib dipilih). Dilengkapi fitur upload foto sepatu saat ini.
- **Kode Pesanan Otomatis:** Setelah booking selesai, sistem menghasilkan kode unik secara acak, seperti `SB-XXXXXX`, yang dapat disalin dengan satu klik.
- **Real-Time Order Tracking:** Pelacakan detail pesanan, data pemilik, total biaya, estimasi waktu penyelesaian, perbandingan Foto Sebelum & Sesudah pengerjaan, dan visualisasi timeline status 11 tahap yang menyala berdasarkan status terkini.
- **Gateway Pembayaran QRIS & Transfer Bank:** Simulasi upload bukti transaksi pembayaran dengan status otomatis berubah ke `Menunggu Verifikasi` di Dashboard Admin.

### 2. Dashboard Admin (Administrator Workspace)
- **Operasional Analytics:** Statistik ringkasan (Total Order, Jumlah Sepatu Proses Cleaning, Pendapatan Hari Ini, Pesanan Menunggu Verifikasi), grafik omset mingguan dinamis berbasis data asli, dan grafik persentase tipe layanan terlaris.
- **CRUD Orders (Kelola Pesanan):** Table interaktif dengan fitur pencarian dan filter status. Admin dapat melakukan edit detail, mengubah status ke 11 alur progres, memperbarui tarif, mengubah status bayar, dan mengupload dokumentasi foto sepatu sesudah dikerjakan (*after*).
- **CRUD Services (Kelola Layanan):** Admin dapat membuat, mengubah tarif, mengedit deskripsi estimasi waktu pengerjaan, dan menghapus layanan perawatan sepatu.
- **Manajemen Pelanggan:** Daftar ringkasan pelanggan beserta nomor WhatsApp (terkoneksi API chat WA langsung) serta total frekuensi order dan total transaksi.
- **Verifikasi Pembayaran:** Panel khusus verifikasi bukti transfer pelanggan untuk mengubah status pembayaran dari `Menunggu Verifikasi` menjadi `Lunas`.
- **Cetak Laporan Keuangan:** Filter laporan berdasarkan tanggal dan status pengerjaan. Menyediakan ringkasan omset bersih, piutang tertunggak, layout cetak PDF formal (`window.print()`), dan export langsung ke file Excel (format `.csv`).
- **Pengaturan Toko:** Mengubah profil nama laundry, kontak WA utama, alamat, dan mengganti QRIS code toko dengan mengupload gambar baru.

---

## 📈 Alur Simulasi Uji Coba Aplikasi

Untuk menguji digitalisasi sistem dari hulu ke hilir, silakan ikuti skenario berikut:
1. **Lakukan Booking Baru:** Di portal pelanggan, buka menu **Booking**. Isi form pendaftaran (misal: atas nama Rimba, Sepatu Converse Biru, layanan Deep Cleaning). Upload foto sebelum dicuci. Klik kirim.
2. **Salin Kode Pesanan:** Anda akan mendapatkan kode seperti `SB-123456`. Salin kode tersebut.
3. **Login Admin:** Masuk ke menu **Admin Login** menggunakan `admin@sibeen.com` / `password123`.
4. **Periksa Dashboard Admin:** Pesanan baru Rimba akan langsung terdaftar di daftar aktivitas terbaru.
5. **Simulasi Pembayaran Pelanggan:**
   - Kembali ke portal pelanggan, buka menu **Tracking**, cari kode `SB-123456`.
   - Di bagian bawah, klik tombol hijau **Bayar Sekarang**.
   - Pilih metode QRIS/Transfer, upload gambar bukti bayar sembarang, dan klik **Konfirmasi**.
   - Status pembayaran order akan berubah menjadi `Menunggu Verifikasi`.
6. **Verifikasi Pembayaran Admin:**
   - Masuk kembali ke dashboard admin, pilih menu **Pembayaran**.
   - Bukti bayar dari Rimba akan muncul. Klik tombol **Terima**.
   - Status bayar Rimba berubah menjadi `Lunas` dan status progres otomatis berlanjut ke **Antrian**.
7. **Proses Pengerjaan Sepatu oleh Admin:**
   - Di dashboard admin, pilih menu **Kelola Pesanan**, cari pesanan Rimba. Klik **Update**.
   - Ubah status dari `Antrian` -> `Cleaning` -> `Drying` -> `Siap Diambil`.
   - Upload foto hasil pengerjaan (*after*) dan klik **Simpan**.
8. **Lacak Kembali oleh Pelanggan:**
   - Buka menu **Tracking**, masukkan kode pesanan Rimba.
   - Status timeline akan terupdate real-time, menampilkan jam pengerjaan tiap tahapan secara tepat, dan menampilkan perbandingan foto sebelum vs sesudah pengerjaan.
