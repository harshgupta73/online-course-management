# 📚 Online Course Management System

A full-stack web application developed using Node.js, Express.js, MongoDB, Mongoose, EJS, and Bootstrap. The system allows users to register, log in securely, manage online courses, and ensures that only the creator of a course can edit or delete it through server-side authorization.

---

# 📌 Project Title

**Online Course Management System**

---

# 🎯 Objective

The objective of this project is to develop a secure web application that allows users to manage online courses efficiently. Users can register, log in, add new courses, update their own courses, and delete them. The system ensures that only the course owner has permission to modify or remove their courses, providing secure access through session-based authentication.

---

# 🛠 Technologies Used

### Frontend
- HTML5
- CSS3
- Bootstrap 5
- EJS

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### Authentication & Security
- Express Session
- BcryptJS
- Method Override

---

# ✨ Project Features

- User Registration
- Secure Login with Password Hashing
- Session-based Authentication
- Add New Courses
- Update Existing Courses
- Delete Courses
- Author-based Authorization
- Course Creation Timestamp
- Responsive Bootstrap UI
- MongoDB Database Integration
- Server-side Validation using Mongoose

---

# 📂 Project Structure

```
online-course-management
│
├── controllers/
├── models/
├── routes/
├── views/
├── screenshots/
├── app.js
├── db.js
├── package.json
└── README.md
```

---

# ⚙️ Installation Steps

### 1. Clone the repository

```bash
git clone https://github.com/harshgupta73/online-course-management.git
```

### 2. Navigate to the project folder

```bash
cd online-course-management
```

### 3. Install dependencies

```bash
npm install
```

### 4. Make sure MongoDB is running locally

```
mongodb://localhost:27017
```

---

# ▶️ How to Run the Project

Start the application using:

```bash
nodemon app.js
```

or

```bash
node app.js
```

Open your browser and visit:

```
http://localhost:4000
```

---

# 🔐 Authentication & Authorization

- Passwords are securely hashed using **BcryptJS**.
- User authentication is managed using **Express Session**.
- Only logged-in users can access the dashboard.
- Only the creator of a course can edit or delete that course.
- Server-side authorization prevents users from modifying another user's course by manually changing the URL.

---

# 📸 Screenshots

## Registration Page

![Registration](screenshots/register.png)

---

## Add Course

![Add Course](screenshots/addCourse.png)

---

## Dashboard After Adding Course

![Dashboard](screenshots/afteradd.png)

---

## Before Editing Course

![Before Edit](screenshots/beforeedit.png)

![Before Edit 2](screenshots/beforeedi2t.png)

---

## After Editing Course

![After Edit](screenshots/afteredit.png)

---

## Before Deleting Course

![Before Delete](screenshots/beforedelete.png)

---

## After Deleting Course

![After Delete](screenshots/afterdelete.png)

---

## Users Collection (MongoDB)

![Users Collection](screenshots/usersmongodb.png)

---

## Courses Collection

![Courses Collection](screenshots/coursesmongodb.png)

---

## Courses Collection with Author Reference

![Courses Collection with Author](screenshots/coursesmongodb2.png)

---

# 📊 Database Schema

## User Collection

| Field | Type |
|--------|------|
| fname | String |
| email | String |
| pass | String (Hashed Password) |

---

## Course Collection

| Field | Type |
|--------|------|
| cname | String |
| trainer | String |
| duration | String |
| fees | Number |
| author | ObjectId (Reference to User) |

---

# 🚀 Future Enhancements

- Search Courses
- Filter Courses
- Pagination
- Admin Panel
- User Profile
- Course Image Upload
- JWT Authentication
- Course Categories
- Enrollment System
- Course Reviews and Ratings

---

# 🔗 GitHub Repository Link

Repository:

https://github.com/harshgupta73/online-course-management

---

# 👨‍💻 Author

**Harsh Gupta**

GitHub Profile:

https://github.com/harshgupta73

---

# ⭐ Support

If you found this project useful, please consider giving it a ⭐ on GitHub.