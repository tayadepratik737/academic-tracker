# 📚 Academic Progress Tracker

A full-stack web application for tracking student academic performance with separate login systems for students and teachers, built with Node.js, Express, and vanilla JavaScript.

## ✨ Features

### 🔐 Authentication & Security
- **Separate Login Systems**: Independent portals for students and teachers
- **Separate Signup Systems**: Students and teachers can register separately
- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcrypt encryption for all passwords
- **Password Confirmation**: Validates password match during registration
- **Role-Based Access Control**: Different permissions for students and teachers
- **Teacher Approval System**: Teachers must approve student access before they can view data
- **Input Validation**: Frontend and backend validation for all forms

### 👨‍🎓 Student Features
- View personal academic performance dashboard
- View marks across all subjects with detailed breakdown
- Track attendance records
- **Interactive Charts**:
  - Subject-wise performance (Bar Chart)
  - Performance trend over time (Line Chart)
  - Attendance distribution (Pie Chart)
- Clean, user-friendly interface
- Pending approval status indicator

### 👨‍🏫 Teacher Features
- **Student Management**: Add, edit, delete student records
- **Marks Management**: Add and manage exam marks for students
- **Attendance Tracking**: Mark and track daily attendance
- **Approval System**: Approve or reject student access requests
- **Excel Export**: Download complete student reports in .xlsx format
- Comprehensive dashboard with all data
- Filter and search capabilities

### 💾 Database
- **JSON File Storage**: No database server required
- Simple, portable, and human-readable
- Easy backup (just copy the database folder)
- Collections: users, students, marks, attendance, subjects, approvals

---

## 📁 Project Structure

```
academic-tracker/
├── backend/
│   ├── controllers/          # Business logic
│   │   ├── authController.js
│   │   ├── studentController.js
│   │   ├── marksController.js
│   │   ├── attendanceController.js
│   │   └── approvalController.js
│   ├── middleware/           # Authentication & authorization
│   │   └── auth.js
│   ├── routes/              # API routes
│   │   ├── auth.js
│   │   └── api.js
│   ├── utils/               # Helper functions
│   │   └── excelExport.js
│   ├── database/            # JSON database files (auto-generated)
│   ├── db.js               # Database utility
│   ├── server.js           # Main server file
│   ├── seed.js             # Demo data seeder
│   ├── package.json
│   └── .env.example
└── frontend/
    ├── css/
    │   └── style.css
    ├── js/
    │   └── app.js
    └── index.html
```

---

## 🚀 Installation & Setup

### Prerequisites
- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- A web browser
- A code editor (VS Code recommended)

### Step 1: Extract the Project
Extract the zip file to your desired location.

### Step 2: Install Backend Dependencies

Open a terminal/command prompt and navigate to the backend folder:

```bash
cd academic-tracker/backend
```

Install dependencies:

```bash
npm install
```

### Step 3: Configure Environment Variables

Create a `.env` file in the `backend` folder:

```bash
# On Windows (Command Prompt)
copy .env.example .env

# On Mac/Linux
cp .env.example .env
```

The default configuration works fine for local development. You can customize if needed.

### Step 4: Seed Demo Data

This creates sample teachers, students, marks, and attendance:

```bash
npm run seed
```

You should see:
```
✅ Seeding complete!

📝 Demo Credentials:
Teacher Login: teacher@demo.com / teacher123
Student Login: pratik@student.com / student123
Student Login: sneha@student.com / student123
```

### Step 5: Start the Backend Server

```bash
npm start
```

Or for development with auto-restart:

```bash
npm run dev
```

You should see:
```
🚀 Server running on http://localhost:5000
📍 Environment: development
✅ Database ready
```

**Keep this terminal window open!** The backend must be running for the app to work.

### Step 6: Open the Frontend

#### Option A: Using VS Code Live Server (Recommended)
1. Open VS Code
2. Install the "Live Server" extension (if not already installed)
3. Open the `academic-tracker` folder in VS Code
4. Right-click on `frontend/index.html`
5. Click "Open with Live Server"

The app will open at `http://127.0.0.1:5500`

#### Option B: Using Python
```bash
cd frontend
python -m http.server 3000
```

Open browser at `http://localhost:3000`

#### Option C: Direct File
Simply double-click `frontend/index.html`

**Note**: Some browsers may block API requests from `file://` URLs. Use Option A or B if you face issues.

---

## 🎯 How to Use

### Register New Account

#### Student Registration
1. Click "Sign Up" on the login page
2. Go to "Student Signup" tab
3. Fill in the form:
   - Full Name
   - Email
   - Student ID (e.g., ST003)
   - Division (e.g., A, B, C)
   - Semester (1-8)
   - Password (min 6 characters)
   - Confirm Password
4. Click "Create Student Account"
5. You'll see a success message: "Your access is pending teacher approval"
6. You can login, but won't see data until a teacher approves you

#### Teacher Registration
1. Click "Sign Up" on the login page
2. Go to "Teacher Signup" tab
3. Fill in the form:
   - Full Name
   - Email
   - Department
   - Password (min 6 characters)
   - Confirm Password
4. Click "Create Teacher Account"
5. You can login immediately with full access

### Teacher Login (Using Demo Account)
1. Go to the Teacher Login tab
2. Enter: `teacher@demo.com` / `teacher123`
3. Access the teacher dashboard with 4 sections:
   - **Manage Students**: Add, edit, delete student records
   - **Manage Marks**: Add exam marks for students
   - **Attendance**: Mark daily attendance
   - **Approvals**: Approve/reject student access requests

### Student Login (Using Demo Account)
1. Go to the Student Login tab
2. Enter: `pratik@student.com` / `student123`
3. If approved, you'll see:
   - Performance statistics
   - Subject-wise bar chart
   - Performance trend line chart
   - Marks table
   - Attendance pie chart

### Approving New Students (Teacher)
1. Login as teacher
2. Click "Approvals" button (shows pending count)
3. You'll see all pending student registration requests
4. Click "Approve" to grant access or "Reject" to deny
5. Once approved, students can view their data

---

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile

### Students (Teacher Only)
- `GET /api/students` - Get all students
- `GET /api/students/:id` - Get single student
- `POST /api/students` - Create student
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student

### Marks
- `GET /api/marks?studentId=` - Get marks
- `POST /api/marks` - Add marks (Teacher only)
- `PUT /api/marks/:id` - Update marks (Teacher only)
- `DELETE /api/marks/:id` - Delete marks (Teacher only)

### Attendance
- `GET /api/attendance?studentId=` - Get attendance
- `POST /api/attendance` - Mark attendance (Teacher only)
- `PUT /api/attendance/:id` - Update attendance (Teacher only)

### Approvals
- `GET /api/approvals/pending` - Get pending approvals (Teacher)
- `PUT /api/approvals/:id` - Approve/reject student (Teacher)
- `GET /api/approvals/me` - Check my approval status (Student)

### Export
- `GET /api/export/:studentId` - Download Excel report (Teacher)

---

## 🛠 Tech Stack

**Backend:**
- Node.js & Express.js
- JSON file database (custom implementation)
- JWT (jsonwebtoken)
- bcryptjs (password hashing)
- ExcelJS (report generation)
- express-validator (input validation)

**Frontend:**
- HTML5, CSS3, JavaScript (ES6+)
- Chart.js (data visualization)
- Responsive design
- No frameworks (vanilla JS)

---

## 📝 Adding New Data

### Add a New Student (via Teacher Dashboard)
1. Login as teacher
2. Go to "Manage Students"
3. Click "+ Add Student"
4. Fill in the form and submit

### Add Marks
1. Login as teacher
2. Go to "Manage Marks"
3. Click "+ Add Marks"
4. Enter student ID, subject, marks, etc.

### Mark Attendance
1. Login as teacher
2. Go to "Attendance"
3. Click "+ Mark Attendance"
4. Select student, subject, status, and date

---

## 🔒 Security Features

1. **Password Hashing**: All passwords encrypted with bcrypt (12 salt rounds)
2. **JWT Tokens**: Expire after 7 days
3. **Role-Based Access**: Middleware checks user roles
4. **Protected Routes**: Authorization required for sensitive operations
5. **Input Validation**: All inputs validated on backend
6. **Approval System**: Teachers must approve students

---

## 🐛 Troubleshooting

**Problem**: "Cannot connect to server"
- **Solution**: Make sure the backend is running (`npm start` in backend folder)

**Problem**: "CORS error" in browser
- **Solution**: Use Live Server or Python HTTP server, not direct file access

**Problem**: Port 5000 already in use
- **Solution**: Change PORT in `.env` file to 5001 or another port. Also update `API_BASE` in `frontend/js/app.js`

**Problem**: Student can't see dashboard
- **Solution**: Login as teacher and approve the student in the Approvals section

---

## 📄 License

This project is created for educational purposes.

---

## 👨‍💻 Author

Created as a mini project demonstration for academic progress tracking.

---

## 🎓 Perfect for

- College mini projects
- Learning full-stack development
- Understanding authentication & authorization
- Practice with REST APIs
- Chart.js integration examples
- File-based database implementation

---

**Enjoy using the Academic Progress Tracker! 🎉**
