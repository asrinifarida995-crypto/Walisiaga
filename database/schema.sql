CREATE DATABASE IF NOT EXISTS walisiaga_db;
USE walisiaga_db;

CREATE TABLE IF NOT EXISTS mahasiswa (
  nim           VARCHAR(20)  PRIMARY KEY,
  nama          VARCHAR(100) NOT NULL,
  email         VARCHAR(100) NOT NULL UNIQUE,
  no_whatsapp   VARCHAR(20)  NOT NULL UNIQUE,
  fakultas      VARCHAR(20)  NOT NULL,
  prodi         VARCHAR(100) NOT NULL,
  password_hash VARCHAR(255) NOT NULL
);

-- Jika tabel mahasiswa sudah ada tetapi belum punya kolom berikut, jalankan:
-- ALTER TABLE mahasiswa ADD nama VARCHAR(100), ADD fakultas VARCHAR(20), ADD prodi VARCHAR(100);
