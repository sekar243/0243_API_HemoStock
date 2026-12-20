- Progress Mingguan (Weekly Progress)
Berikut perkembangan pengerjaan HemoStock per minggu, sesuai riwayat commit yang tercatat di Git:

📅 Minggu 14 (17 Desember 2026 - 20 Desember 2026)
- Inisialisasi Proyek (b3e9919, 5057620): Commit awal repositori, inisialisasi proyek backend HemoStock, dan konfigurasi package.json.
- Skema Database & Koneksi MySQL (3990fc8, fee7564, 656f815): Skema database lima entitas beserta relasi dan constraint, skrip inisialisasi database dan pembuatan tabel, serta konfigurasi koneksi MySQL dengan Sequelize.
- Model Sequelize (253b395, 87b0ebb, 9a86339, b83bded, 48c23ec): Model Pengguna, KantongDarah, serta golongan darah, lokasi penyimpanan, dan sumber darah, lalu inisialisasi model dan relasi antartabel (models/index.js).
- Utilitas, JWT & Akun Admin Awal (32cb727, 5b32388, 53fb55b, e6cf601): Kelas ApiError, pesan sistem dan fungsi bantuan, pembuatan serta verifikasi token JWT (access dan refresh), dan seed akun Admin awal.
- Middleware Autentikasi & Penanganan Galat (8a6e0d2, 123c559, 1720770): Autentikasi token dan pembatasan akses berdasarkan role, middleware galat dan endpoint tidak ditemukan, serta middleware validasi isian.
- Validasi Isian (express-validator) (9fd952c, cc4b52b, 124721e, 9877d85, 79bded5, 8bfd4cc, 4d42a50, 466c151, 3355233, 42895b8, a3b0467, 3921fbb): Validasi registrasi, login, kantong, pengguna, golongan, lokasi, dan sumber dengan pesan sesuai SRS. Implementasi Joi diganti ke express-validator dan file pesan yang tidak terpakai dihapus.
- Service (Logika Bisnis) (66426c7, e675452, f15c8e6, f5f0e22, a76fe90, 1316e2d): Layanan autentikasi (registrasi, login, refresh token), pengelolaan kantong darah, data pendukung, akun pengguna, dan ringkasan dashboard.
- Controller (1917b67, 9b637f1, eaf1927, 7cb220e, f69b8db): Controller CRUD untuk kantong, data pendukung, dan pengguna, serta controller ringkasan dashboard.
- Routing API v1 (2511851, 8a34449, 9b32bb6, c230a04, 7c06b16, 4affdb9): Routing dasar /api/v1, lalu rute autentikasi, dashboard, kantong, data pendukung, dan pengguna dengan autentikasi dan pembatasan role.
- Server Express & Health Check (af4909e, 5a65feb): Konfigurasi server Express dengan middleware, koneksi database, dan endpoint health check.
- Pembaruan Dependensi (1d2210c, 048a28c): Pembaruan package-lock.json dan versi dependensi, penambahan express-validator, dan penghapusan Joi.
