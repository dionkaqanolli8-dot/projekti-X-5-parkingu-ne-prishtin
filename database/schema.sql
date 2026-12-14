
CREATE DATABASE parkimi_prishtina;

USE parkimi_prishtina;

CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE
);

CREATE TABLE zones (
    zone_id INT AUTO_INCREMENT PRIMARY KEY,
    zone_name VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE parking (
    parking_id INT AUTO_INCREMENT PRIMARY KEY,
    zone_id INT NOT NULL,
    name VARCHAR(100) NOT NULL,
    capacity INT NOT NULL CHECK (capacity > 0),
    price DECIMAL(6,2) NOT NULL CHECK (price >= 0),
    FOREIGN KEY (zone_id) REFERENCES zones(zone_id)
);

CREATE TABLE reservations (
    reservation_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    parking_id INT NOT NULL,
    reservation_date DATE NOT NULL,
    hours INT NOT NULL CHECK (hours BETWEEN 1 AND 24),
    FOREIGN KEY (user_id) REFERENCES users(user_id),
    FOREIGN KEY (parking_id) REFERENCES parking(parking_id)
);

CREATE TABLE payments (
    payment_id INT AUTO_INCREMENT PRIMARY KEY,
    reservation_id INT NOT NULL UNIQUE,
    amount DECIMAL(8,2) NOT NULL CHECK (amount >= 0),
    status VARCHAR(30) NOT NULL DEFAULT 'Pending',
    FOREIGN KEY (reservation_id)
        REFERENCES reservations(reservation_id)
);
