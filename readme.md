# Hybrid ToDo Web App

A hybrid full-stack task management web application that splits responsibilities across two backend services connected to a shared **MongoDB** database (`hybrid_todo`): **Node.js / Express** handles user authentication (`users` collection), while **Python / Flask** powers the core ToDo CRUD operations (`todos` collection).

## Features

- **Dual-Service Architecture:** Decoupled Node.js authentication service (`Auth Node`) and Flask task management service (`Core Flask`) sharing a unified MongoDB database (`hybrid_todo`).
- **User Authentication:** Sliding dual-panel Sign Up and Log In interface with MongoDB user storage (`users` collection), account creation, and sign-out support.
- **Full ToDo CRUD:** Add tasks with a title and description, view timestamped tasks in a clean table (`todos` collection), update existing items, and delete completed tasks.
- **Personalized Dashboard:** Displays the logged-in user's name in the navigation bar alongside quick sign-out access.

## Tech Stack

- **Database:** MongoDB (`hybrid_todo` database with `users` and `todos` collections)
- **Authentication Service (`Auth Node`):** Node.js, Express.js, Mongoose, EJS, JavaScript, CSS
- **Core ToDo Service (`Core Flask`):** Python, Flask, PyMongo, HTML/Jinja2, CSS

## Project Structure

```text
Hybrid-TODO-Web-App/
├── Auth Node/
│   ├── models/
│   │   └── User.js
│   ├── public/
│   │   ├── css/
│   │   │   └── style.css
│   │   └── script/
│   │       └── script.js
│   ├── views/
│   │   └── index.ejs
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
├── Core Flask/
│   ├── static/
│   │   ├── script.js
│   │   └── style.css
│   ├── templates/
│   │   ├── base.html
│   │   ├── index.html
│   │   └── update.html
│   ├── app.py
│   └── Procfile
├── assets/
│   ├── login.png
│   ├── signup.png
│   └── dashboard.png
├── .gitignore
├── requirements.txt
└── README.md
```

## Screenshots

### 1. Log In Page
![Log In Page](assets/login.png)

### 2. Create Account (Sign Up) Page
![Sign Up Page](assets/signup.png)

### 3. ToDo Dashboard (CRUD Operations)
![ToDo Dashboard](assets/dashboard.png)

## Getting Started

### Prerequisites
- **Node.js** (v18+ recommended) & **npm**
- **MongoDB** (local MongoDB server or MongoDB Atlas with database `hybrid_todo`)
- **Python** (3.10+) & **pip**

### 1. Clone the Repository
```bash
git clone https://github.com/himanshukr-07/Hybrid-TODO-Web-App.git
cd Hybrid-TODO-Web-App
```

### 2. Run the Node.js Authentication Service
```bash
cd "Auth Node"
npm install
node server.js
```
*(Configure your MongoDB connection URI pointing to `hybrid_todo`, port, and any auth/JWT secrets in `Auth Node/.env` before starting.)*

### 3. Run the Flask ToDo Service
Open a second terminal in the project root:
```bash
python -m venv .venv
# Windows:
.venv\Scripts\activate
# macOS/Linux:
# source .venv/bin/activate

pip install -r requirements.txt
cd "Core Flask"
python app.py
```
*(Ensure your Flask environment also connects to the same `hybrid_todo` MongoDB database and `pymongo` is listed in `requirements.txt`.)*

## Author

**Himanshu Kumar** — [GitHub (@himanshukr-07)](https://github.com/himanshukr-07)