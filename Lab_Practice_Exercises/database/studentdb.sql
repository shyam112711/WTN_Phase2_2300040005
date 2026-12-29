CREATE DATABASE IF NOT EXISTS studentdb;
USE studentdb;

CREATE TABLE IF NOT EXISTS students (
  student_id BIGINT PRIMARY KEY AUTO_INCREMENT,
  student_name VARCHAR(100) NOT NULL,
  department VARCHAR(80),
  email VARCHAR(150) NOT NULL UNIQUE,
  marks DECIMAL(5,2) NOT NULL
);

-- Optional sample data
INSERT INTO students(student_name, department, email, marks)
VALUES
('Ananya Rao','ECE','ananya@example.com',88.50),
('Rahul Kumar','CSE','rahul@example.com',76.00),
('Meera Das','IT','meera@example.com',92.00);
