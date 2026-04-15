-- Schema pour la base de données University Portal

CREATE DATABASE IF NOT EXISTS university_portal CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE university_portal;

-- Table des administrateurs
CREATE TABLE IF NOT EXISTS admins (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  nom VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Table des actualités
CREATE TABLE IF NOT EXISTS actualites (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titre_fr VARCHAR(255) NOT NULL,
  titre_ar VARCHAR(255),
  titre_en VARCHAR(255),
  contenu_fr TEXT NOT NULL,
  contenu_ar TEXT,
  contenu_en TEXT,
  image_url VARCHAR(500),
  auteur_id INT,
  published BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (auteur_id) REFERENCES admins(id) ON DELETE SET NULL
);

-- Table des événements
CREATE TABLE IF NOT EXISTS evenements (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titre_fr VARCHAR(255) NOT NULL,
  titre_ar VARCHAR(255),
  titre_en VARCHAR(255),
  description_fr TEXT NOT NULL,
  description_ar TEXT,
  description_en TEXT,
  date_debut DATETIME NOT NULL,
  date_fin DATETIME,
  lieu VARCHAR(255),
  image_url VARCHAR(500),
  published BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Table des formations
CREATE TABLE IF NOT EXISTS formations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titre_fr VARCHAR(255) NOT NULL,
  titre_ar VARCHAR(255),
  titre_en VARCHAR(255),
  description_fr TEXT NOT NULL,
  description_ar TEXT,
  description_en TEXT,
  duree VARCHAR(100),
  niveau VARCHAR(100),
  image_url VARCHAR(500),
  published BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Table des contacts
CREATE TABLE IF NOT EXISTS contacts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  sujet VARCHAR(255),
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insertion d'un admin par défaut (mot de passe: admin123)
INSERT INTO admins (email, password_hash, nom) VALUES 
('admin@university.com', '$2a$10$rQZ9vXJXL5K5Z5Z5Z5Z5ZeYhQGYhQGYhQGYhQGYhQGYhQGYhQGYhQ', 'Administrateur');
