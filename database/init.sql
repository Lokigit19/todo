CREATE DATABASE IF NOT EXISTS todo;

USE todo;

CREATE TABLE IF NOT EXISTS tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    task VARCHAR(255),
    status VARCHAR(50)
);

INSERT INTO tasks(task,status)
VALUES
('Learn Docker','Pending'),
('Learn Jenkins','Pending');
