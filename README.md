# SecurePrint

<div align="center">

# 🔒 SecurePrint – Secure Document Printing Platform

*A secure and modern web application for uploading, managing, and printing confidential documents.*

![React](https://img.shields.io/badge/Frontend-React-61DAFB?logo=react)
![Django](https://img.shields.io/badge/Backend-Django-092E20?logo=django)
![DRF](https://img.shields.io/badge/API-Django_REST_Framework-red)
![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL-336791?logo=postgresql)
![License](https://img.shields.io/badge/License-MIT-green)

</div>

---

## 📖 Overview

SecurePrint is a full-stack web application designed to provide a secure and efficient document printing service. It allows users to upload confidential documents, submit print requests, and monitor their status while ensuring secure access through authentication and role-based authorization.

The frontend is developed using **React**, while the backend is powered by **Django REST Framework**, providing REST APIs for seamless communication. The application ensures that sensitive documents are accessible only to authorized users and print shop administrators.

---
🌐 Live Demo

🚀 Try SecurePrint online:

https://secureprint-direct-917359321965.asia-southeast1.run.app

No installation is required. Simply open the link in your browser to explore the application.

---

## ✨ Features

* 🔐 User Registration & Login
* 👤 Secure Authentication
* 📄 Upload Confidential Documents
* 🖨️ Submit Print Requests
* 📊 Track Print Request Status
* 📜 View Print History
* 👨‍💼 Admin Dashboard
* 👥 Role-Based Access Control
* 🔒 Secure File Management
* 📱 Responsive User Interface
* ⚡ REST API Integration

---

## 🛠️ Tech Stack

### Frontend

* React.js
* JavaScript (ES6+)
* HTML5
* CSS3
* Bootstrap / Tailwind CSS

### Backend

* Django
* Django REST Framework (DRF)

### Database

* PostgreSQL

### Authentication

* JWT Authentication

### Version Control

* Git
* GitHub

---

## 📂 Project Structure

```text
SecurePrint/
│
├── frontend/                 # React Application
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/                  # Django Backend
│   ├── accounts/
│   ├── print_requests/
│   ├── media/
│   ├── static/
│   ├── secureprint/
│   ├── manage.py
│   └── requirements.txt
│
└── README.md
```

---

## 🚀 Installation

### Clone the Repository

```bash
git clone https://github.com/your-username/secureprint.git

cd secureprint
```

---

### Backend Setup

```bash
cd backend

python -m venv venv

source venv/bin/activate
# Windows
venv\Scripts\activate

pip install -r requirements.txt

python manage.py migrate

python manage.py runserver
```

---

### Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

---

## 🔐 User Roles

### Customer

* Register/Login
* Upload Documents
* Place Print Requests
* View Print Status
* Download Print History

### Administrator

* Manage Users
* Manage Print Requests
* Update Request Status
* View Dashboard
* Monitor Uploaded Documents

---

## 📡 REST API

Example endpoints:

```text
POST   /api/register/
POST   /api/login/
GET    /api/profile/
POST   /api/upload/
POST   /api/print-request/
GET    /api/print-request/
PATCH  /api/print-request/{id}/
DELETE /api/print-request/{id}/
```

---

## 🎯 Future Enhancements

* QR Code-Based Secure Printing
* OTP Verification Before Printing
* Email Notifications
* Payment Gateway Integration
* Cloud File Storage
* End-to-End Encryption
* Print Scheduling
* Multi-Print Shop Support
* AI-Based Document Classification

---

## 🤝 Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Push your branch.
5. Open a Pull Request.

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Gyana Ranjan Kar**

B.Tech CSE (Cyber Security)

ITER, SOA University

GitHub: https://github.com/itsgyanranjan

---

## ⭐ Support

If you found this project useful, consider giving it a ⭐ on GitHub.

It helps others discover the project and motivates further development.
