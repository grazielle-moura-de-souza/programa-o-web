-- Banco e tabela usados pelos exemplos (rode no phpMyAdmin do XAMPP ou no DBeaver)
CREATE DATABASE IF NOT EXISTS aulanode;
USE aulanode;

CREATE TABLE IF NOT EXISTS books (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  pageqty INT NOT NULL
);
