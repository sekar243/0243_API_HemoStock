- Progress Mingguan (Weekly Progress)
  
Berikut perkembangan pengerjaan HemoStock per minggu, sesuai riwayat commit yang tercatat di Git:

### 📅 Minggu 14 (17 - 20 Desember 2026)

- **Inisialisasi Proyek Backend** (`b3e9919`, `5057620`): Membuat repositori awal berisi kerangka backend dan menyiapkan `package.json` dengan skrip `start`, `dev`, `db:init`, dan `db:seed`, serta dependensi `express`, `sequelize`, `mysql2`, `jsonwebtoken`, `bcryptjs`, `helmet`, `cors`, dan `dotenv`.
- **Skema Database & Koneksi MySQL** (`3990fc8`, `fee7564`, `656f815`): Menyusun `db/schema.sql` untuk lima tabel (`pengguna`, `golongan_darah`, `lokasi_penyimpanan`, `sumber_darah`, `kantong_darah`) beserta relasi dan *constraint*-nya, membuat skrip `db/init-db.js` untuk membuat database dan tabel, serta konfigurasi koneksi `Sequelize` pada `src/config/database.js`.
- **Model Sequelize & Relasi Antartabel** (`253b395`, `87b0ebb`, `9a86339`, `b83bded`, `48c23ec`): Membuat model `Pengguna`, `KantongDarah`, serta `GolonganDarah`, `LokasiPenyimpanan`, dan `SumberDarah` (`dataPendukung.model.js`), lalu mendaftarkan relasi *one-to-many* antarmodel pada `src/models/index.js`.
- **Utilitas & Token JWT** (`32cb727`, `5b32388`, `53fb55b`): Menambahkan kelas `ApiError` untuk galat berstatus HTTP, `helpers.js` berisi pesan sistem, `catchAsync`, dan fungsi tanggal (`today`, `addDays`, `isValidDate`), serta `tokens.js` dengan `signAccessToken`, `signRefreshToken`, `verifyAccessToken`, dan `verifyRefreshToken`.
- **Seed Akun Admin Awal** (`e6cf601`): Membuat `db/seed.js` untuk menambahkan akun Admin pertama dari variabel `.env` dengan kata sandi ter-*hash* `bcrypt`, dan aman dijalankan berulang kali (*idempotent*).
- **Middleware Autentikasi, Galat & Validasi** (`8a6e0d2`, `123c559`, `1720770`): Membuat `authenticate` untuk memeriksa token `Bearer`, `requireRole` untuk pembatasan akses *Admin* dan *Petugas*, `notFound` serta `errorHandler` untuk balasan galat berformat JSON, dan `validate` untuk mengumpulkan galat isian.
- **Validasi Isian dengan `express-validator`** (`9fd952c`, `cc4b52b`, `124721e`, `9877d85`, `79bded5`, `8bfd4cc`, `4d42a50`, `466c151`, `3355233`, `42895b8`, `a3b0467`, `3921fbb`): Menulis aturan validasi `auth`, `kantong`, `pengguna`, dan `dataPendukung` dengan pesan galat sesuai SRS. Implementasi awal memakai `Joi`, lalu diganti ke `express-validator`, dan file pesan terpisah (`messages.js`) dihapus karena pesan ditulis langsung di tiap aturan.
- **Service Autentikasi** (`66426c7`, `e675452`): Membuat `auth.service.js` berisi `register` (akun baru selalu *Petugas*), `login` dengan pesan galat umum, dan `refresh` untuk menerbitkan token baru, beserta `auth.controller.js`.
- **Service & Controller Kantong Darah** (`f5f0e22`, `7cb220e`): Membuat `kantong.service.js` dengan fungsi `list` (pencarian `?q=` dan filter golongan/lokasi), `get`, `create`, `update`, dan `remove`, termasuk aturan kode kantong unik dan status *Kedaluwarsa* otomatis, beserta `kantong.controller.js`.
- **Service & Controller Data Pendukung** (`a76fe90`, `eaf1927`): Membuat `dataPendukung.service.js` dan `dataPendukung.controller.js` yang dipakai bersama oleh golongan darah, lokasi penyimpanan, dan sumber darah, dengan penolakan hapus (`409`) saat data masih dipakai kantong.
- **Service & Controller Pengguna** (`f15c8e6`, `f69b8db`): Membuat CRUD akun pada `pengguna.service.js` dan `pengguna.controller.js`, termasuk larangan menghapus akun sendiri serta menghapus atau menurunkan Admin terakhir.
- **Ringkasan Dashboard** (`1316e2d`, `9b637f1`, `1917b67`): Membuat fungsi `summary` pada `dashboard.service.js` untuk menghitung total kantong, jumlah per golongan, kantong mendekati kedaluwarsa (7 hari), dan yang sudah kedaluwarsa, serta `dashboard.controller.js`.
- **Routing API v1** (`2511851`, `8a34449`, `9b32bb6`, `c230a04`, `7c06b16`, `4affdb9`): Membuat `routes/v1/index.js` yang memasang `/auth`, `/dashboard`, `/kantong`, `/golongan`, `/lokasi`, `/sumber`, dan `/pengguna`, lengkap dengan `authenticate` dan `requireRole` pada tiap rute.
- **Server Express & Health Check** (`af4909e`, `5a65feb`): Menyusun `src/index.js` dengan `helmet`, `cors`, `express.json`, endpoint `/health` yang memeriksa koneksi database, pemasangan rute `/api/v1`, dan `connectDB` sebelum server dijalankan.
- **Pembaruan Dependensi** (`1d2210c`, `048a28c`): Memperbarui `package-lock.json`, menambahkan `express-validator`, dan menghapus `Joi`.

### 📅 Minggu 15 (27 Desember 2026)

- **Validasi Golongan Darah & Kontak Sumber** (`a09dd3b`): Memperbarui `src/validations/dataPendukung.validation.js`. Nama golongan darah kini hanya boleh salah satu dari `A+`, `A-`, `B+`, `B-`, `AB+`, `AB-`, `O+`, atau `O-` (huruf kecil otomatis diubah menjadi huruf besar), dan kolom kontak sumber darah hanya boleh berisi angka 0-9 dengan panjang maksimal 30 karakter. Pesan galat ditulis sesuai SRS.
- **Validasi Status & Tanggal Kedaluwarsa Kantong** (`cca5cc1`): Menambahkan aturan pada fungsi `update` di `src/services/kantong.service.js`. Kantong berstatus *Kedaluwarsa* atau *Tidak Tersedia* tidak dapat diubah kembali menjadi *Tersedia*, dan kantong yang tanggalnya sudah lewat tidak dapat diberi tanggal kedaluwarsa yang belum lewat. Pelanggaran aturan dibalas `422` beserta pesan pada kolom terkait.

### 📅 Minggu 16 (29 Desember 2026)

- **Validasi Nama, Akun, dan Kata Sandi pada Registrasi** (`dad2ac1`): Memperbarui `src/validations/auth.validation.js`. Nama kini minimal 3 karakter, maksimal 100 karakter, dan harus mengandung minimal satu huruf (angka masih boleh, tetapi nama tidak boleh hanya berisi simbol atau angka). Akun minimal 4 karakter, maksimal 50 karakter, tidak boleh mengandung spasi, dan harus mengandung minimal satu huruf. Kata sandi tetap minimal 8 karakter dan kini harus berisi huruf serta angka. Pesan galat ditulis langsung pada tiap aturan.
- **Validasi Nama dan Akun pada Kelola Pengguna** (`c04a3f8`): Menerapkan aturan nama dan akun yang sama pada `src/validations/pengguna.validation.js` sehingga penambahan dan perubahan akun oleh Admin mengikuti aturan yang sama dengan registrasi.
- **Validasi Nama Lokasi, Nama Sumber, dan Alamat** (`208bbdf`): Memperbarui `src/validations/dataPendukung.validation.js` agar nama lokasi penyimpanan, nama sumber darah, dan alamat sumber tidak boleh hanya berisi angka (harus memuat minimal satu huruf).
