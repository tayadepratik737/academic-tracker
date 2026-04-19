# 🚀 Quick Start Guide

## For First-Time Users

### Option 1: Use Demo Accounts (Fastest Way)

**Teacher Account:**
```
Email: teacher@demo.com
Password: teacher123
```

**Student Account:**
```
Email: pratik@student.com
Password: student123
```

Just login and explore all features immediately!

---

### Option 2: Create Your Own Account

#### As a Student:

1. **Go to Signup Page**
   - Click "Sign Up" link on login page
   - Select "Student Signup" tab

2. **Fill Registration Form**
   ```
   Name: Your Full Name
   Email: your.email@example.com
   Student ID: ST999 (or any unique ID)
   Division: A (or B, C, etc.)
   Semester: Select 1-8
   Password: YourPassword123
   Confirm Password: YourPassword123
   ```

3. **Submit**
   - You'll see: "Your access is pending teacher approval"
   - You can login but won't see data yet

4. **Wait for Approval**
   - Ask a teacher to approve your account
   - Or use demo teacher account to approve yourself

5. **Login & Explore**
   - After approval, login to see your dashboard
   - View charts, marks, and attendance

---

#### As a Teacher:

1. **Go to Signup Page**
   - Click "Sign Up" link on login page
   - Select "Teacher Signup" tab

2. **Fill Registration Form**
   ```
   Name: Dr. John Smith
   Email: john.smith@example.com
   Department: Computer Science Engineering
   Password: SecurePass123
   Confirm Password: SecurePass123
   ```

3. **Submit**
   - Account created immediately
   - No approval needed for teachers

4. **Login & Explore**
   - Login with your credentials
   - Full access to all teacher features

---

## Testing the Full Workflow

Want to see the complete student approval workflow? Here's how:

### Step 1: Create a Student Account
```bash
1. Click "Sign Up"
2. Student Signup tab
3. Fill form with:
   - Name: Test Student
   - Email: test@student.com
   - Student ID: ST100
   - Division: A
   - Semester: 6
   - Password: test123
4. Submit
```

### Step 2: Approve the Student (as Teacher)
```bash
1. Logout (if logged in as student)
2. Login as teacher: teacher@demo.com / teacher123
3. Click "Approvals" button (shows badge with count)
4. You'll see "Test Student" in pending list
5. Click "Approve" button
```

### Step 3: Login as Student
```bash
1. Logout
2. Login as: test@student.com / test123
3. Now you can see the full dashboard!
```

---

## Common First Steps

### For Teachers:

**1. Add a Student**
- Go to "Manage Students"
- Click "+ Add Student"
- Fill student details
- Student is added to system

**2. Add Marks**
- Go to "Manage Marks"
- Click "+ Add Marks"
- Enter student ID, subject, exam type, marks
- Marks are recorded

**3. Mark Attendance**
- Go to "Attendance"
- Click "+ Mark Attendance"
- Select student, subject, date, status
- Attendance is marked

**4. Export Report**
- Go to "Manage Students"
- Find a student row
- Click "Export" button
- Excel file downloads automatically

---

### For Students:

**1. View Dashboard**
- Login to see your stats at the top
- 4 stat cards show: Avg Marks, Attendance, Total Exams, Subjects

**2. Check Charts**
- Subject-wise Performance (Bar Chart)
- Performance Trend (Line Chart)
- Attendance Distribution (Pie Chart)

**3. View Detailed Marks**
- Scroll down to "My Marks" table
- See all exam results with dates

---

## Troubleshooting First-Time Issues

**Problem**: "Your access is pending teacher approval"
**Solution**: 
- This is normal for new students
- Login as teacher (teacher@demo.com / teacher123)
- Go to Approvals section
- Approve your student account

**Problem**: "Email already registered"
**Solution**: 
- This email is already in use
- Try a different email
- Or login if it's your account

**Problem**: "Passwords do not match"
**Solution**: 
- Make sure Password and Confirm Password are identical
- Check for typos

**Problem**: Can't see any data as student
**Solution**: 
- Make sure you're approved by a teacher
- Ask teacher to add marks and attendance for your student ID

---

## Sample Test Data

Want to populate with realistic test data?

### Add Student via Teacher Dashboard:
```
Name: Alice Johnson
Student ID: ST201
Email: alice@test.com
Division: B
Semester: 5
Phone: 9876543210
```

### Add Marks:
```
Student ID: ST201
Subject: Data Structures
Exam Type: Unit Test 1
Marks Obtained: 85
Total Marks: 100
Exam Date: 2026-03-15
```

### Mark Attendance:
```
Student ID: ST201
Subject: Data Structures
Status: Present
Date: 2026-04-15
```

---

## Next Steps

After exploring the basic features:

1. **Try adding multiple students**
2. **Add marks for different subjects**
3. **Mark attendance over multiple days**
4. **Export a report to Excel**
5. **Create a new teacher account**
6. **Create a new student account and approve it**

---

## Need Help?

- Check the main README.md for detailed documentation
- See CHANGELOG.md for what's new
- All demo credentials are in README.md
- Backend must be running for app to work (`npm start` in backend folder)

---

**Enjoy exploring the Academic Progress Tracker! 📚✨**
