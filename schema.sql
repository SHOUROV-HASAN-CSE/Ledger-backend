CREATE DATABASE IF NOT EXISTS ledger;
USE ledger;

CREATE TABLE IF NOT EXISTS ledger_user (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    user_name VARCHAR(255) NOT NULL,
    user_alt_name VARCHAR(255),
    user_address VARCHAR(255),
    user_amount DECIMAL(10, 2)
);
