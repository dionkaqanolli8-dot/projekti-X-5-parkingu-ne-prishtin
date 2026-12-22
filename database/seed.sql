
USE parkimi_prishtina;

INSERT INTO users (name, email) VALUES
('Ardi Berisha', 'ardi@email.com'),
('Besa Krasniqi', 'besa@email.com'),
('Dion Krasniqi', 'dion@email.com'),
('Luan Gashi', 'luan@email.com'),
('Era Hoxha', 'era@email.com');

INSERT INTO zones (zone_name) VALUES
('Qendra'),
('Ulpiane'),
('Dardani'),
('Pejton'),
('Kalabri');

INSERT INTO parking (zone_id, name, capacity, price) VALUES
(1, 'Parking Qendra', 50, 1.00),
(2, 'Parking Ulpiana', 40, 0.80),
(3, 'Parking Dardania', 30, 0.70),
(4, 'Parking Pejton', 35, 1.00),
(5, 'Parking Kalabria', 40, 0.80);

INSERT INTO reservations
(user_id, parking_id, reservation_date, hours) VALUES
(1, 1, '2026-12-15', 2),
(2, 2, '2026-12-16', 3),
(3, 3, '2026-12-17', 1),
(4, 4, '2026-12-18', 2),
(5, 5, '2026-12-19', 4);

INSERT INTO payments
(reservation_id, amount, status) VALUES
(1, 2.00, 'Paid'),
(2, 2.40, 'Pending'),
(3, 0.70, 'Paid'),
(4, 2.00, 'Pending'),
(5, 3.20, 'Paid');

-- Gabimet


--Gabimi 1
INSERT INTO users (name, email)
VALUES ('Ardi', 'ardi@example.com');


INSERT INTO users (name, email)
VALUES ('Beni', 'ardi@example.com');

--Gabimi 2
INSERT INTO parking
(parking_id, zone_id, name, capacity, price)
VALUES (99, 999, 'Parking Test', 50, 1.00);