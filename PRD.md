# Product Requirements Document (PRD)
## Ekosistem Aplikasi Laundry

| Informasi Dokumen | Detail |
| :--- | :--- |
| **Versi** | 1.0.0 |
| **Tanggal** | Juni 2026 |
| **Status** | Draft Perencanaan Produk |
| **Target Rilis** | Q3 2026 |

---

## 1. Ringkasan Eksekutif

Industri layanan laundry terus berkembang seiring meningkatnya mobilitas masyarakat. Namun, banyak pelaku usaha skala kecil hingga menengah (UMKM) masih mengandalkan pencatatan manual berbasis kertas. Hal ini menimbulkan risiko kesalahan rekapitulasi keuangan, pakaian tertukar/hilang, serta minimnya transparansi status cucian bagi pelanggan.

Proyek **"Ekosistem Aplikasi Laundry"** dirancang sebagai solusi end-to-end untuk mendigitalkan seluruh rantai operasional laundry. Sistem ini mengintegrasikan aplikasi pelanggan (mobile), pelacakan armada kurir (mobile), kasir/POS (web), hingga dasbor analitik untuk pemilik usaha (web).

> **Visi Produk:** Menjadi platform manajemen laundry all-in-one yang memberikan efisiensi operasional bagi pemilik usaha dan kemudahan bagi pelanggan.

---

## 2. Tujuan & Sasaran

* **Efisiensi Operasional:** Memangkas waktu administrasi kasir saat menerima pakaian hingga 50% melalui otomatisasi kalkulasi berat dan harga.
* **Transparansi & Kepercayaan:** Meningkatkan retensi pelanggan dengan pembaruan status cucian real-time.
* **Optimalisasi Logistik:** Memaksimalkan produktivitas kurir lewat penugasan digital berbasis lokasi dan rute terdekat.
* **Keputusan Berbasis Data:** Membantu pemilik bisnis memantau performa cabang, omzet harian, dan tren layanan terlaris secara instan.

---

## 3. Target Pengguna (User Personas)

### Pelanggan
* **Profil:** Pekerja kantoran, mahasiswa, atau keluarga urban yang sibuk.
* **Masalah:** Tidak punya waktu mencuci sendiri, malas mengantar pakaian, dan cemas tentang status cucian.
* **Kebutuhan:** Pemesanan antar-jemput, pembayaran nontunai, notifikasi status.

### Kasir & Admin Outlet
* **Profil:** Staf operasional gerai laundry.
* **Masalah:** Catatan manual, salah kalkulasi, dan kesulitan melacak barang.
* **Kebutuhan:** POS cepat, kalkulasi otomatis, pencarian pesanan dan nomor rak.

### Kurir
* **Profil:** Staf penjemput dan pengantar cucian.
* **Masalah:** Salah alamat, urutan rute tidak efisien, bukti serah terima kurang jelas.
* **Kebutuhan:** Daftar tugas terstruktur, navigasi peta, bukti foto digital.

### Pemilik Usaha
* **Profil:** Pemilik atau investor cabang laundry.
* **Masalah:** Sulit memantau pendapatan saat tidak di toko, rawan fraud, dan susah laporan keuangan.
* **Kebutuhan:** Dasbor analitik, laporan otomatis, kontrol harga dan staf.

---

## 4. Ruang Lingkup & Fitur

### Fase 1: MVP
Fokus pada digitalisasi pencatatan internal dan aplikasi konsumen.

| Modul | Fitur Utama | Prioritas |
| :--- | :--- | :--- |
| **Mobile App Pelanggan** | Registrasi/login, katalog layanan, pemesanan pickup/dropoff, tracking status | Tinggi |
| **Web POS Kasir** | Penerimaan cucian, validasi berat/jumlah, kalkulasi harga, struk digital | Tinggi |
| **Web Dashboard Owner** | Grafik omzet, manajemen data layanan/staf, laporan arus kas | Tinggi |

### Fase 2: Pengiriman & Pembayaran
Fokus pada otomasi logistik dan integrasi pihak ketiga.

| Modul | Fitur Utama | Prioritas |
| :--- | :--- | :--- |
| **Mobile App Kurir** | Antrean penjemputan, optimasi rute, bukti serah terima foto | Tinggi |
| **Sistem Pembayaran** | Integrasi payment gateway, QRIS dinamis, callback pembayaran | Tinggi |
| **WhatsApp Otomatisasi** | Link nota digital, notifikasi status cucian selesai | Menengah |

---

## 5. Alur Pengguna Utama

1. Pelanggan memesan layanan melalui aplikasi.
2. Kurir menerima tugas penjemputan dan mengambil pakaian.
3. Kasir memeriksa, menimbang, dan menginput pesanan ke sistem.
4. Pelanggan menerima notifikasi tagihan dan membayar.
5. Operator memperbarui status cucian hingga selesai.
6. Kurir mengantar pakaian bersih dan menyelesaikan transaksi.

---

## 6. Kebutuhan Non-Fungsional

* **Keamanan:** Enkripsi data sensitif, privasi pelanggan.
* **Performa:** Sinkronisasi status dalam < 2 detik.
* **Offline Support:** Web POS tetap bisa input saat koneksi bermasalah.
* **Usability:** Antarmuka ramah layar sentuh dengan sedikit klik.

---

## 7. KPI

* **100% Paperless:** Eliminasi nota kertas dalam 2 bulan.
* **Kecepatan Kasir:** Proses cucian masuk < 3 menit per pelanggan.
* **Retensi Pelanggan:** ≥ 25% repeat order dalam 1 bulan.
* **Akurasi Pesanan:** Komplain kurang dari 0.1% per bulan.

---

## 8. Skema Database Singkat

* `users`: `id`, `name`, `email`, `phone`, `role`
* `services`: `id`, `name`, `price_per_kg`, `price_per_unit`, `estimated_hours`
* `orders`: `id`, `customer_id`, `cashier_id`, `driver_id`, `total_weight`, `total_price`, `payment_status`, `current_status`
* `order_status_logs`: `id`, `order_id`, `status`, `updated_at`, `updated_by`

---

## Lisensi

Dokumen ini disiapkan sebagai bahan perencanaan produk. Gunakan dan modifikasi sesuai kebutuhan pengembangan Anda.
