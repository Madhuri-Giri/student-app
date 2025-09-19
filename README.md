
# 🏫 Student Management System

A simple **React + JSON Server** application to manage student records with login authentication.

---

## 🎬 Screenshots

| Login Page | Student Listing | Add Student |
|------------|----------------|-------------|
| ![Login Page](image-2.png) | ![Student Listing](image-3.png) | ![Add Student](image-1.png) |

---

## 🛠️ Prerequisites

Before setting up the project, make sure you have the following installed:

- **Node.js** (v18+ recommended) – [Download Node.js](https://nodejs.org/)  
- **Git** (optional, for cloning the repo) – [Download Git](https://git-scm.com/)  

**Optional Tools:**

- VS Code or any preferred code editor  
- Postman (for testing APIs)

---

## 📥 1. Clone the Repository

```bash
git clone {your-github-repo-url}
cd Student-Management-App
```

---

## 📦 2. Install Dependencies

```bash
npm install
```

---

## 🔧 3. Set Up JSON Server

1. Create a `db.json` file in the project root (if not already present).  
2. Add default admin credentials and an empty students array:

```json
{
  "users": [
    {
      "id": 1,
      "email": "admin@gmail.com",
      "password": "U2FsdGVkX1+zI8s7n3j/sB9m2P5t1cW5eX/X1b/P8/c="
    }
  ],
  "students": []
}
```

---

## 🚀 4. Start JSON Server

```bash
npx json-server --watch db.json --port 5000
```

---

## ⚛️ 5. Start the React App

```bash
npm run dev
```

Open the app in your browser at:  
[http://localhost:5173](http://localhost:5173)

---

## 🔑 6. Default Login Credentials

| Email | Password |
|-------|----------|
| admin@gmail.com | Admin@12345 |

---

✅ You are all set! Now you can **login**, **view**, and **manage student records**.
