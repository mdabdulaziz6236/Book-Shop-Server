# 📚 Book Shop API Server

This is the backend server for the Book Shop Management System. It provides RESTful API endpoints to manage book data, connecting the Next.js frontend with a MongoDB database.

**Live URL:** https://book-shop-server-three.vercel.app

---

## 🚀 Features

- **RESTful API:** Clean endpoints for fetching and adding data.
- **Database Integration:** Uses **MongoDB (Native Driver)** for efficient data storage.
- **Serverless Ready:** Optimized configuration to run on **Vercel** as a serverless function.
- **CORS Enabled:** Securely communicates with the frontend application.

---

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB
- **Deployment:** Vercel

---

## 🔗 API Endpoints

| Method | Endpoint      | Description                          |
| :----- | :------------ | :----------------------------------- |
| `GET`  | `/`           | Health check (Returns "Server Running") |
| `GET`  | `/items`      | Retrieve all books from the database |
| `GET`  | `/items/:id`  | Retrieve a single book by its ID     |
| `POST` | `/items`      | Add a new book to the collection     |

---

## ⚙️ Setup & Installation

Follow these steps to run the server locally on your machine.

### 1. Clone the Repository
```bash
git clone https://github.com/mdabdulaziz6236/Book-Shop-Server
cd server
