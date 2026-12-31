CREATE DATABASE IF NOT EXISTS university;
USE university;
CREATE TABLE IF NOT EXISTS classes (code VARCHAR(10) PRIMARY KEY, name VARCHAR(100) NOT NULL, time VARCHAR(30) NOT NULL);
CREATE TABLE IF NOT EXISTS students (id INT PRIMARY KEY, name VARCHAR(100) NOT NULL);
CREATE TABLE IF NOT EXISTS enrollments (
  student_id INT NOT NULL,
  class_code VARCHAR(10) NOT NULL,
  grade INT NULL,
  PRIMARY KEY (student_id, class_code),
  FOREIGN KEY (student_id) REFERENCES students(id),
  FOREIGN KEY (class_code) REFERENCES classes(code)
);
INSERT IGNORE INTO classes VALUES ('CS101','Programming I','Mon 09:00'), ('CS201','Data Structures','Tue 11:00'), ('CS305','Databases','Thu 14:00');
INSERT IGNORE INTO students VALUES (1,'Sara Haddad'), (2,'Omar Khalil'), (3,'Lina Nassar');
INSERT IGNORE INTO enrollments (student_id, class_code) VALUES (1,'CS101'),(2,'CS101'),(3,'CS101'),(1,'CS201'),(2,'CS201'),(3,'CS305');
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(100) NOT NULL,
  role ENUM('student','instructor','admin') NOT NULL DEFAULT 'student'
);
-- Major and admission decision (also upgrades an existing users table)
ALTER TABLE users ADD COLUMN IF NOT EXISTS major VARCHAR(100) NULL;
ALTER TABLE users ADD COLUMN IF NOT EXISTS status ENUM('Pending','Accepted','Rejected') NOT NULL DEFAULT 'Pending';
