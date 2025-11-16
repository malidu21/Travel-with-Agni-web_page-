CREATE DATABASE travel_with_agni;
USE travel_with_agni;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE searches (
    id INT AUTO_INCREMENT PRIMARY KEY,
    destination VARCHAR(100),
    travel_date DATE,
    travel_type VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
); 