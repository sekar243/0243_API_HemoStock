CREATE TABLE IF NOT EXISTS pengguna (
  id_pengguna   INT          NOT NULL AUTO_INCREMENT,
  nama          VARCHAR(100) NOT NULL,
  username      VARCHAR(50)  NOT NULL,
  password_hash VARCHAR(255) NOT NULL,           
  role          VARCHAR(20)  NOT NULL DEFAULT 'Petugas',
  PRIMARY KEY (id_pengguna),
  UNIQUE KEY uq_pengguna_username (username), 
  CONSTRAINT chk_pengguna_role CHECK (role IN ('Admin', 'Petugas'))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS golongan_darah (
  id_golongan   INT        NOT NULL AUTO_INCREMENT,
  nama_golongan VARCHAR(5) NOT NULL,
  PRIMARY KEY (id_golongan),
  UNIQUE KEY uq_golongan_nama (nama_golongan)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS lokasi_penyimpanan (
  id_lokasi   INT          NOT NULL AUTO_INCREMENT,
  nama_lokasi VARCHAR(100) NOT NULL,
  keterangan  TEXT         NULL,            
  PRIMARY KEY (id_lokasi),
  UNIQUE KEY uq_lokasi_nama (nama_lokasi)        
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS sumber_darah (
  id_sumber   INT          NOT NULL AUTO_INCREMENT,
  nama_sumber VARCHAR(100) NOT NULL,
  alamat      TEXT         NOT NULL,             
  kontak      VARCHAR(30)  NOT NULL,            
  PRIMARY KEY (id_sumber),
  UNIQUE KEY uq_sumber_nama (nama_sumber)      
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS kantong_darah (
  id_kantong          INT          NOT NULL AUTO_INCREMENT,
  kode_kantong        VARCHAR(50)  NOT NULL,
  id_golongan         INT          NOT NULL,
  id_lokasi           INT          NOT NULL,
  id_sumber           INT          NOT NULL,
  id_pengguna         INT          NOT NULL,     
  tanggal_kedaluwarsa DATE         NOT NULL,
  status              VARCHAR(30)  NOT NULL DEFAULT 'Tersedia',
  foto_label          VARCHAR(255) NULL,        
  PRIMARY KEY (id_kantong),
  UNIQUE KEY uq_kantong_kode (kode_kantong),     
  KEY idx_kantong_kedaluwarsa (tanggal_kedaluwarsa),
  CONSTRAINT fk_kantong_golongan FOREIGN KEY (id_golongan) REFERENCES golongan_darah (id_golongan)
    ON UPDATE CASCADE ON DELETE RESTRICT,        
  CONSTRAINT fk_kantong_lokasi FOREIGN KEY (id_lokasi) REFERENCES lokasi_penyimpanan (id_lokasi)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_kantong_sumber FOREIGN KEY (id_sumber) REFERENCES sumber_darah (id_sumber)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_kantong_pengguna FOREIGN KEY (id_pengguna) REFERENCES pengguna (id_pengguna)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT chk_kantong_status CHECK (status IN ('Tersedia', 'Kedaluwarsa', 'Tidak Tersedia'))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;