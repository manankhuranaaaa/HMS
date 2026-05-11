# Hospital Management System (HMS)

Full-stack Hospital Management System with role-based dashboards for Patients, Doctors, and Admins.

## 🧑💻 Tech Stack

- **Frontend**: React (Vite) + Tailwind CSS
- **Backend**: Node.js + Express.js
- **Database**: MySQL
- **Auth**: JWT + bcrypt

---

## 📦 Installation

### 1. Clone & Install Dependencies

```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd server
npm install
cd ..
```

### 2. Database Setup

```bash
# Create database and tables
mysql -u root -p < server/models/schema.sql
```

Or manually:
```sql
CREATE DATABASE hms_db;
USE hms_db;
-- Then run the schema.sql content
```

### 3. Environment Variables

Backend `.env` is already configured:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=Manan@1409
DB_NAME=hms_db
JWT_SECRET=hms_jwt_secret_key_2024
PORT=5000
```

---

## 🚀 Running the Application

### Start Backend Server
```bash
cd server
npm run dev
# Server runs on http://localhost:5000
```

### Start Frontend
```bash
npm run dev
# Frontend runs on http://localhost:5173
```

---

## 🔐 User Roles & Features

### 1. **Patient Dashboard** (`/patient`)
- Enter symptoms
- Book appointments
- View assigned doctor (name, specialization, room, fees)
- Track appointment status (pending/approved/rejected)

### 2. **Doctor Dashboard** (`/doctor`)
- Add/update profile:
  - Specialization
  - Experience
  - Degree
  - Fees
  - Room number
- View assigned patients
- Approve/reject appointments

### 3. **Admin Dashboard** (`/admin`)
- View all appointments
- Approve/reject appointments
- Reassign doctors to appointments
- Dashboard statistics

---

## 🔄 Appointment Flow

1. **Patient** enters symptoms and books appointment
2. **Backend** auto-assigns a doctor
3. **Admin** reviews and approves/rejects
4. **Doctor** sees assigned patients and can update status

---

## 🛠️ API Endpoints

### Auth
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login (returns JWT + user role)

### Doctors
- `GET /api/doctors` - List all doctors
- `GET /api/doctors/profile` - Get doctor's profile (protected)
- `PUT /api/doctors/profile` - Update doctor profile (protected)
- `GET /api/doctors/patients` - Get assigned patients (protected)

### Appointments
- `POST /api/appointments` - Book appointment (patient only)
- `GET /api/appointments` - Get appointments (role-filtered)
- `PUT /api/appointments/:id` - Update status/reassign (admin/doctor)

---

## 📁 Project Structure

```
HMS/
├── server/
│   ├── config/
│   │   └── db.js              # MySQL connection
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── doctorController.js
│   │   └── appointmentController.js
│   ├── middleware/
│   │   └── auth.js            # JWT verification
│   ├── models/
│   │   └── schema.sql         # Database schema
│   ├── routes/
│   │   ├── auth.js
│   │   ├── doctors.js
│   │   └── appointments.js
│   ├── .env
│   ├── index.js               # Express server
│   └── package.json
├── src/
│   ├── api/
│   │   └── index.js           # Axios API client
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── Patient.jsx
│   │   ├── Doctor.jsx
│   │   └── Admin.jsx
│   ├── components/
│   └── App.jsx                # Routes + auth guard
└── package.json
```

---

## 🔒 Security Features

- Password hashing with bcrypt
- JWT-based authentication
- Protected routes with role-based access control
- Token stored in localStorage
- Middleware for role verification

---

## 🧪 Testing the System

1. **Register** as Patient, Doctor, and Admin (3 separate accounts)
2. **Login** as Patient → book appointment
3. **Login** as Admin → approve appointment / reassign doctor
4. **Login** as Doctor → view assigned patients, update profile

---

## 📝 Database Schema

### `users`
- id, name, email, password (hashed), role (admin/doctor/patient)

### `doctors`
- id, user_id, specialization, experience, degree, fees, room_no

### `patients`
- id, user_id, symptoms

### `appointments`
- id, patient_id, doctor_id, symptoms, status (pending/approved/rejected), date

---

## 🎨 UI Features

- Modern gradient design with Tailwind CSS
- Smooth animations with Framer Motion
- Responsive layout
- Role-based navigation
- Real-time status updates

---

## 🐛 Troubleshooting

**MySQL Connection Error:**
```bash
# Check MySQL is running
mysql -u root -p

# Verify credentials in server/.env
```

**Port Already in Use:**
```bash
# Change PORT in server/.env
# Or kill existing process
lsof -ti:5000 | xargs kill
```

---

## 📄 License

MIT
