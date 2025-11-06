# 🎬 Creator Management API

A simple RESTful API built with **Express.js** and **LowDB** to manage creator profiles.
It supports authentication (for admin only) and CRUD operations for creators.

---

## 🚀 Features

* 🔐 **Admin Login**
* 👤 **Add, View, Edit, and Delete Creators**
* 💾 **Persistent JSON storage** using LowDB
* 🌍 **CORS-enabled** for frontend integration
* ⚙️ **Lightweight & Easy Setup**

---

## 🛠️ Tech Stack

* [Node.js](https://nodejs.org/)
* [Express.js](https://expressjs.com/)
* [LowDB](https://github.com/typicode/lowdb)
* [nanoid](https://github.com/ai/nanoid)
* [CORS](https://www.npmjs.com/package/cors)
* [Body-Parser](https://www.npmjs.com/package/body-parser)

---

## 📦 Installation

```bash
# Clone the repository
git clone <repo-url>
cd <project-folder>

# Install dependencies
npm install
```

---

## ▶️ Run the Server

```bash
node index.js
```

The server will start on:

```
http://localhost:4000
```

---

## 🔑 Admin Credentials

| Field    | Value                                         |
| -------- | --------------------------------------------- |
| Email    | [admin@creator.com](mailto:admin@creator.com) |
| Password | admin123                                      |

---

## 📚 API Endpoints

### 🔐 Login

**POST** `/login`

**Request Body:**

```json
{
  "email": "admin@creator.com",
  "password": "admin123"
}
```

**Response:**

```json
{
  "success": true,
  "token": "admin-token-123"
}
```

---

### 👥 Get All Creators

**GET** `/creators`

**Response:**

```json
[
  {
    "id": "xyz123",
    "name": "John Doe",
    "designation": "Influencer",
    "about": "Tech reviewer",
    "price": "500",
    "media": "https://example.com/image.jpg"
  }
]
```

---

### 🔍 Get Creator by ID

**GET** `/creators/:id`

**Response:**

```json
{
  "id": "xyz123",
  "name": "John Doe",
  "designation": "Influencer",
  "about": "Tech reviewer",
  "price": "500",
  "media": "https://example.com/image.jpg"
}
```

---

### ➕ Add a Creator

**POST** `/creators`

**Request Body:**

```json
{
  "name": "John Doe",
  "designation": "Influencer",
  "about": "Tech reviewer",
  "price": "500",
  "media": "https://example.com/image.jpg"
}
```

**Response:**

```json
{
  "id": "generated-id",
  "name": "John Doe",
  "designation": "Influencer",
  "about": "Tech reviewer",
  "price": "500",
  "media": "https://example.com/image.jpg"
}
```

---

### ✏️ Update a Creator

**PUT** `/creators/:id`

**Request Body:**

```json
{
  "price": "600",
  "about": "Updated details"
}
```

**Response:**

```json
{
  "id": "xyz123",
  "name": "John Doe",
  "designation": "Influencer",
  "about": "Updated details",
  "price": "600",
  "media": "https://example.com/image.jpg"
}
```

---

### ❌ Delete a Creator

**DELETE** `/creators/:id`

**Response:**

```json
{ "success": true }
```

---

## 📁 Database

Data is stored in a file named `db.json` in the project root directory:

```json
{
  "creators": []
}
```

---

## 🧩 Notes

* This API uses a static admin account for simplicity (no JWT auth).
* You can modify the `ADMIN` object in the source code to change credentials.
* LowDB stores data in `db.json` — suitable for lightweight, small-scale projects.

---

## 📜 License

This project is open source and available under the [MIT License](LICENSE).
