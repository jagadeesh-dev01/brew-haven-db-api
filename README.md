# ☕ Brew Haven Database API

This is Project 3 of my Full Stack Development Internship at DecodeLabs.

The project is a RESTful backend API built using Node.js, Express.js, MongoDB Atlas, and Mongoose. It performs complete CRUD operations for managing coffee products in the Brew Haven application.

---

## 🚀 Features

- Create new coffee items
- Read all coffee items
- Read a single coffee item by ID
- Update coffee details
- Delete coffee items
- MongoDB Atlas cloud database integration
- Mongoose schema validation
- Error handling with proper HTTP status codes
- Environment variable security using `.env`

---

## 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Postman
- Git & GitHub

---

## 📂 Project Structure

```bash
brew-haven-db-api/
│
├── models/
│   └── Coffee.js
│
├── .gitignore
├── README.md
├── package.json
├── package-lock.json
├── server.js
```

---

## 📌 API Endpoints

| Method | Endpoint           | Description             |
| ------ | ------------------ | ----------------------- |
| POST   | `/api/coffees`     | Create a new coffee     |
| GET    | `/api/coffees`     | Get all coffees         |
| GET    | `/api/coffees/:id` | Get single coffee by ID |
| PUT    | `/api/coffees/:id` | Update coffee           |
| DELETE | `/api/coffees/:id` | Delete coffee           |

---

## ▶️ How to Run Locally

### 1. Clone Repository

```bash
git clone https://github.com/jagadeesh-dev01/brew-haven-db-api.git
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Create `.env` File

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
```

### 4. Start Server

```bash
node server.js
```

Server will run at:

```bash
http://localhost:3000
```

---

## 🧪 Testing

API endpoints were tested successfully using Postman.

---

## 📖 Internship Project

This project was developed as part of the DecodeLabs Full Stack Development Internship Program.
