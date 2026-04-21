# Notes App with Categories

A simple full-stack Notes App built with HTML, CSS, JavaScript, Node.js, Express, and MySQL.

## Features
- Create notes
- Edit notes
- Delete notes
- Organize notes by category
- Save notes in MySQL database

## Project Structure
- `frontend/index.html` - frontend UI
- `frontend/style.css` - styling
- `frontend/script.js` - frontend logic
- `server.js` - Express server and API
- `sql/schema.sql` - MySQL table setup

## Setup

### 1) Install dependencies
```bash
npm install
```

### 2) Create database
Run the SQL file in MySQL Workbench or phpMyAdmin:
```sql
CREATE DATABASE notes_app;
USE notes_app;
CREATE TABLE notes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255),
    content TEXT,
    category VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
SELECT * FROM notes;
```

Or copy the SQL content and run it manually.

### 3) Create a `.env` file
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=notes_app
PORT=3000
```

### 4) Start the app
```bash
npm start
```

Then open:
```bash
http://localhost:3000
```
