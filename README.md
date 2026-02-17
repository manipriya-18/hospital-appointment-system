# 🏥 Hospital Appointment Management System

A full-stack web application that allows patients to book hospital appointments online and enables administrators to manage and confirm bookings efficiently.

---

## 📌 Project Overview

The **Hospital Appointment Management System** is designed to simplify the appointment booking process in hospitals.  
Patients can select departments, doctors, and appointment dates, while the admin dashboard displays all bookings in real time.

This project eliminates manual appointment handling and improves efficiency for both patients and hospital staff.

---

## ✨ Features

### 👨‍⚕️ Patient Side
- Book appointments online
- Select department & doctor
- View doctor availability in real time
- Auto-detect urgency based on symptoms
- Instant booking confirmation
- Email confirmation after booking

### 🧑‍💼 Admin Side
- View all appointments
- See booking status (Confirmed / Cancelled)
- Manage appointments easily
- Real-time data update

---

## 🛠️ Technologies Used

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- MySQL

### Other Tools
- Nodemailer (Email notifications)
- Git & GitHub

---

## 📂 Project Structure
HOSPITAL-APPOINTMENT-SYSTEM/
│
├── css/
│   └── style.css
│
├── js/
│   ├── booking.js        # Appointment booking logic
│   ├── dashboard.js     # Admin dashboard functionality
│   ├── doctors.js       # Doctor listing & availability
│   ├── login.js         # Login functionality
│   └── storage.js       # Local storage / session handling
│
├── node_modules/        # Installed dependencies (ignored in GitHub)
│
├── admin.html           # Admin dashboard page
├── contact.html         # Contact page
├── doctors.html         # Doctors information page
├── home.html            # Home page
├── index.html           # Main landing page
├── login.html           # Login page
├── services.html        # Hospital services page
│
├── server.js            # Backend server (Node.js + Express)
├── package.json         # Project dependencies & scripts
├── package-lock.json    # Dependency lock file
├── README.md            # Project documentation
└── .gitignore           # Files/folders to ignore in GitHub


## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/hospital-appointment-system.git
2️⃣ Install Dependencies
bash
Copy code
npm install
3️⃣ Setup Database
Create a MySQL database named:

sql
Copy code
hospital_db
Create required tables (appointments, users, etc.)

4️⃣ Run the Server
bash
Copy code
node server.js
Server will start at:

arduino
Copy code
http://localhost:3000
📧 Email Configuration
Email notifications are sent using Nodemailer

Gmail App Password is required

Do NOT use your normal Gmail password

🔐 Security Notes
.env file is ignored using .gitignore

Sensitive credentials are not pushed to GitHub

Node modules are excluded

🚀 Future Enhancements
User authentication (Login / Signup)

Appointment rescheduling

Payment gateway integration

SMS notifications

Responsive UI with React

👩‍🎓 Academic Use
This project is suitable for:

Mini Project

Final Year Project

Internship Project

College Demonstrations & Viva

👩‍💻 Developed By
Name: Mani Priya
Branch: Information Technology
Project Type: Mini Project