# 📝 Industrix Full Stack Todo Application

Hello! Welcome to the Industrix Full Stack Todo Application repository. 

[cite_start]This project is a web-based task management application (Todo List) developed as part of the *Full Stack Engineer Intern Coding Challenge* for Industrix[cite: 1, 2, 5]. [cite_start]This document is specifically written to help you (new team members) quickly understand, install, and run this project on your local computer without any confusion[cite: 92, 93, 112, 113].

## ✨ Project Overview & Features
[cite_start]This application allows users to record tasks, group them into categories, and track their completion status[cite: 10, 110]. 

Core Features:
* [cite_start]Todo Management: Create, read, edit, and delete tasks (CRUD), as well as change their status to completed or incomplete[cite: 12, 13, 14, 15, 16].
* [cite_start]Categories: Grouping tasks by categories such as *Work*, *Personal*, etc.[cite: 21].
* [cite_start]Pagination & Search: Displaying 10 items per page (handled on the server side) and a task search feature based on title to facilitate data retrieval[cite: 24, 25].

## 🛠️ Tech Stack Used
* [cite_start]Frontend: React.js (using Vite), Ant Design (UI Framework), Axios[cite: 31, 35].
* [cite_start]Backend: Node.js with the Express.js framework[cite: 38, 39].
* [cite_start]Database & ORM: PostgreSQL with the Sequelize ORM[cite: 39, 41].

---

## 🚀 Installation Guide (Step-by-Step)

Let’s run this application on your computer! [cite_start]Follow the guide below in order[cite: 112, 114].

### Prerequisites (Must be installed on your computer)
1. Node.js (LTS version / v18+ recommended).
2. PostgreSQL (Running on the default local port: `5432`).
3. pgAdmin / DBeaver (An application for viewing and executing database scripts).

### Step 1: Database Setup
1. Open your PostgreSQL instance (using pgAdmin/DBeaver).
2. Create a new database and name it `industrix_db`.
3. [cite_start]Open the *Query Tool* tab for the `industrix_db` database, then run the following SQL command to create the table and populate it with initial data (run the *up* migration)[cite: 42, 122]:

```sql
-- Create the categories table
CREATE TABLE categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    color VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Creating the todos table
CREATE TABLE todos (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    completed BOOLEAN DEFAULT false,
    category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
    priority VARCHAR(50) DEFAULT ‘medium’,
    due_date TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Inserting default category data
INSERT INTO categories (name, color) VALUES 
(‘Work’, ‘blue’), (‘Personal’, ‘green’), (‘Shopping’, ‘orange’);


Step 2: Running the Backend (API Server)
Open a terminal or command prompt.

Navigate to the backend folder: cd backend

Install all required libraries:

Bash
npm install
Open the file backend/config/database.js. Make sure the PostgreSQL password listed there matches the password on your computer.

Run the backend server:

Bash
npm run dev
(A success message will appear: “PostgreSQL Database connected!”. The server is running at http://localhost:3000)


Step 3: Running the Frontend (Web Interface)
Open a new terminal (leave the backend terminal running).

Navigate to the frontend folder: cd frontend

Install all UI libraries:

Bash
npm install
Run the web application:

Bash
npm run dev
Open your browser and go to: http://localhost:5173 🎉