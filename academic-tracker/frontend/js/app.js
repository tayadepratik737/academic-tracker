/**
 * Academic Progress Tracker - Frontend App
 * Handles all client-side logic, API calls, and UI interactions
 */

const API_BASE = 'http://localhost:5000/api';
let currentUser = null;
let authToken = null;

// ============ UTILITY FUNCTIONS ============

function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.className = `toast show ${type}`;
  setTimeout(() => toast.classList.remove('show'), 3000);
}

function showError(elementId, message) {
  const el = document.getElementById(elementId);
  el.textContent = message;
  el.style.display = 'block';
}

function hideError(elementId) {
  document.getElementById(elementId).style.display = 'none';
}

async function apiCall(endpoint, options = {}) {
  try {
    const headers = { 'Content-Type': 'application/json' };
    if (authToken) headers.Authorization = `Bearer ${authToken}`;
    
    const response = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers: { ...headers, ...options.headers }
    });
    
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Request failed');
    return data;
  } catch (err) {
    throw err;
  }
}

// ============ AUTH FUNCTIONS ============

function switchLoginTab(role) {
  document.querySelectorAll('#loginPage .tab-btn').forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');
  document.getElementById('loginRole').value = role;
  
  const demoCreds = role === 'student' 
    ? 'Student: pratik@student.com / student123'
    : 'Teacher: teacher@demo.com / teacher123';
  document.getElementById('demoCreds').textContent = demoCreds;
}

function switchSignupTab(role) {
  document.querySelectorAll('#signupPage .tab-btn').forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');
  
  if (role === 'student') {
    document.getElementById('studentSignupForm').style.display = 'block';
    document.getElementById('teacherSignupForm').style.display = 'none';
  } else {
    document.getElementById('studentSignupForm').style.display = 'none';
    document.getElementById('teacherSignupForm').style.display = 'block';
  }
}

function showSignupPage() {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('signupPage').classList.add('active');
  hideError('signupError');
  document.getElementById('signupSuccess').style.display = 'none';
}

function showLoginPage() {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('loginPage').classList.add('active');
  hideError('loginError');
}

// Student Signup Form Handler
document.getElementById('studentSignupForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  hideError('signupError');
  document.getElementById('signupSuccess').style.display = 'none';
  
  const name = document.getElementById('stuName').value.trim();
  const email = document.getElementById('stuEmail').value.trim();
  const studentId = document.getElementById('stuStudentId').value.trim();
  const division = document.getElementById('stuDivision').value.trim();
  const semester = document.getElementById('stuSemester').value;
  const password = document.getElementById('stuPassword').value;
  const confirmPassword = document.getElementById('stuConfirmPassword').value;
  
  // Validation
  if (!name || !email || !studentId || !division || !semester || !password) {
    showError('signupError', 'Please fill all required fields');
    return;
  }
  
  if (password !== confirmPassword) {
    showError('signupError', 'Passwords do not match');
    return;
  }
  
  if (password.length < 6) {
    showError('signupError', 'Password must be at least 6 characters');
    return;
  }
  
  try {
    const data = await apiCall('/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        name, email, password, role: 'student',
        studentId, division, semester: parseInt(semester)
      })
    });
    
    // Show success message
    const successMsg = document.getElementById('signupSuccess');
    successMsg.textContent = data.message || 'Registration successful! Your access is pending teacher approval. You can login now.';
    successMsg.style.display = 'block';
    
    // Clear form
    document.getElementById('studentSignupForm').reset();
    
    // Redirect to login after 3 seconds
    setTimeout(() => {
      showLoginPage();
      showToast('Registration successful! Please login.');
    }, 3000);
    
  } catch (err) {
    showError('signupError', err.message);
  }
});

// Teacher Signup Form Handler
document.getElementById('teacherSignupForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  hideError('signupError');
  document.getElementById('signupSuccess').style.display = 'none';
  
  const name = document.getElementById('tchName').value.trim();
  const email = document.getElementById('tchEmail').value.trim();
  const department = document.getElementById('tchDepartment').value.trim();
  const password = document.getElementById('tchPassword').value;
  const confirmPassword = document.getElementById('tchConfirmPassword').value;
  
  // Validation
  if (!name || !email || !password) {
    showError('signupError', 'Please fill all required fields');
    return;
  }
  
  if (password !== confirmPassword) {
    showError('signupError', 'Passwords do not match');
    return;
  }
  
  if (password.length < 6) {
    showError('signupError', 'Password must be at least 6 characters');
    return;
  }
  
  try {
    const data = await apiCall('/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        name, email, password, role: 'teacher', department
      })
    });
    
    // Show success message
    const successMsg = document.getElementById('signupSuccess');
    successMsg.textContent = 'Registration successful! You can login now with your credentials.';
    successMsg.style.display = 'block';
    
    // Clear form
    document.getElementById('teacherSignupForm').reset();
    
    // Redirect to login after 2 seconds
    setTimeout(() => {
      showLoginPage();
      showToast('Registration successful! Please login.');
    }, 2000);
    
  } catch (err) {
    showError('signupError', err.message);
  }
});

document.getElementById('loginForm')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  hideError('loginError');
  
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;
  const role = document.getElementById('loginRole').value;
  
  try {
    const data = await apiCall('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password, role })
    });
    
    authToken = data.token;
    currentUser = data.user;
    localStorage.setItem('token', authToken);
    localStorage.setItem('user', JSON.stringify(currentUser));
    
    showToast('Login successful!');
    
    if (role === 'student') {
      showStudentDashboard();
    } else {
      showTeacherDashboard();
    }
  } catch (err) {
    showError('loginError', err.message);
  }
});

function logout() {
  authToken = null;
  currentUser = null;
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('loginPage').classList.add('active');
  showToast('Logged out successfully');
}

// Check if already logged in
window.addEventListener('DOMContentLoaded', () => {
  const savedToken = localStorage.getItem('token');
  const savedUser = localStorage.getItem('user');
  
  if (savedToken && savedUser) {
    authToken = savedToken;
    currentUser = JSON.parse(savedUser);
    
    if (currentUser.role === 'student') {
      showStudentDashboard();
    } else {
      showTeacherDashboard();
    }
  }
});

// ============ STUDENT DASHBOARD ============

async function showStudentDashboard() {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('studentDashboard').classList.add('active');
  document.getElementById('studentName').textContent = currentUser.name;
  
  // Check approval status
  try {
    const approval = await apiCall('/approvals/me');
    if (approval.data.status !== 'approved') {
      document.getElementById('approvalPending').style.display = 'block';
      document.getElementById('studentContent').style.display = 'none';
      return;
    }
  } catch (err) {
    console.error('Approval check failed:', err);
  }
  
  document.getElementById('approvalPending').style.display = 'none';
  document.getElementById('studentContent').style.display = 'block';
  
  await loadStudentData();
}

async function loadStudentData() {
  try {
    const [marksData, attendanceData] = await Promise.all([
      apiCall(`/marks?studentId=${currentUser.studentId}`),
      apiCall(`/attendance?studentId=${currentUser.studentId}`)
    ]);
    
    const marks = marksData.data;
    const attendance = attendanceData.data;
    
    // Calculate stats
    const avgMarks = marks.length > 0 
      ? (marks.reduce((sum, m) => sum + m.percentage, 0) / marks.length).toFixed(1)
      : 0;
    
    const attendancePercentage = attendance.length > 0
      ? ((attendance.filter(a => a.status === 'present').length / attendance.length) * 100).toFixed(1)
      : 0;
    
    const subjects = [...new Set(marks.map(m => m.subject))];
    
    // Update stats cards
    document.getElementById('avgMarks').textContent = avgMarks + '%';
    document.getElementById('attendance').textContent = attendancePercentage + '%';
    document.getElementById('totalExams').textContent = marks.length;
    document.getElementById('subjects').textContent = subjects.length;
    
    // Populate marks table
    const marksTable = document.getElementById('marksTable').querySelector('tbody');
    marksTable.innerHTML = marks.map(m => `
      <tr>
        <td>${m.subject}</td>
        <td>${m.examType}</td>
        <td>${m.marksObtained}/${m.totalMarks}</td>
        <td>${m.percentage}%</td>
        <td>${new Date(m.examDate).toLocaleDateString()}</td>
      </tr>
    `).join('');
    
    // Create subject chart
    createSubjectChart(marks, subjects);
    
    // Create trend chart
    createTrendChart(marks);
    
    // Create attendance pie chart
    createAttendancePie(attendance);
    
  } catch (err) {
    console.error('Failed to load student data:', err);
    showToast('Failed to load data', 'error');
  }
}

function createSubjectChart(marks, subjects) {
  const ctx = document.getElementById('subjectChart');
  const subjectAvg = subjects.map(sub => {
    const subMarks = marks.filter(m => m.subject === sub);
    return subMarks.reduce((sum, m) => sum + m.percentage, 0) / subMarks.length;
  });
  
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: subjects,
      datasets: [{
        label: 'Average Marks (%)',
        data: subjectAvg,
        backgroundColor: ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#43e97b']
      }]
    },
    options: {
      responsive: true,
      scales: { y: { beginAtZero: true, max: 100 } }
    }
  });
}

function createTrendChart(marks) {
  const ctx = document.getElementById('trendChart');
  const sortedMarks = [...marks].sort((a, b) => new Date(a.examDate) - new Date(b.examDate));
  
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: sortedMarks.map((m, i) => `Exam ${i + 1}`),
      datasets: [{
        label: 'Performance Trend',
        data: sortedMarks.map(m => m.percentage),
        borderColor: '#667eea',
        backgroundColor: 'rgba(102, 126, 234, 0.1)',
        tension: 0.4,
        fill: true
      }]
    },
    options: {
      responsive: true,
      scales: { y: { beginAtZero: true, max: 100 } }
    }
  });
}

function createAttendancePie(attendance) {
  const ctx = document.getElementById('attendancePie');
  const present = attendance.filter(a => a.status === 'present').length;
  const absent = attendance.filter(a => a.status === 'absent').length;
  
  new Chart(ctx, {
    type: 'pie',
    data: {
      labels: ['Present', 'Absent'],
      datasets: [{
        data: [present, absent],
        backgroundColor: ['#48bb78', '#fc8181']
      }]
    },
    options: { responsive: true }
  });
}

// ============ TEACHER DASHBOARD ============

async function showTeacherDashboard() {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('teacherDashboard').classList.add('active');
  document.getElementById('teacherName').textContent = currentUser.name;
  
  await loadTeacherData();
}

async function loadTeacherData() {
  await loadStudents();
  await loadAllMarks();
  await loadAllAttendance();
  await loadApprovals();
}

function showSection(section) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.getElementById(`${section}Section`).classList.add('active');
}

// Students Management
async function loadStudents() {
  try {
    const data = await apiCall('/students');
    const tbody = document.getElementById('studentsTable').querySelector('tbody');
    tbody.innerHTML = data.data.map(s => `
      <tr>
        <td>${s.studentId}</td>
        <td>${s.name}</td>
        <td>${s.division}</td>
        <td>${s.semester}</td>
        <td>
          <button class="btn-outline" style="padding:6px 12px;font-size:12px;" onclick="editStudent('${s._id}')">Edit</button>
          <button class="btn-danger" style="padding:6px 12px;font-size:12px;" onclick="deleteStudent('${s._id}')">Delete</button>
          <button class="btn-success" style="padding:6px 12px;font-size:12px;" onclick="exportReport('${s.studentId}')">Export</button>
        </td>
      </tr>
    `).join('');
  } catch (err) {
    showToast('Failed to load students', 'error');
  }
}

function openAddStudentModal() {
  document.getElementById('modalBody').innerHTML = `
    <h3>Add New Student</h3>
    <form id="addStudentForm">
      <div class="form-group"><label>Name</label><input type="text" name="name" required></div>
      <div class="form-group"><label>Student ID</label><input type="text" name="studentId" required></div>
      <div class="form-group"><label>Email</label><input type="email" name="email" required></div>
      <div class="form-group"><label>Division</label><input type="text" name="division" required></div>
      <div class="form-group"><label>Semester</label><input type="number" name="semester" min="1" max="8" required></div>
      <div class="form-group"><label>Phone</label><input type="text" name="phone"></div>
      <button type="submit" class="btn-primary">Add Student</button>
    </form>
  `;
  document.getElementById('modal').style.display = 'flex';
  
  document.getElementById('addStudentForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    try {
      await apiCall('/students', { method: 'POST', body: JSON.stringify(data) });
      showToast('Student added successfully');
      closeModal();
      loadStudents();
    } catch (err) {
      showToast(err.message, 'error');
    }
  });
}

async function deleteStudent(id) {
  if (!confirm('Delete this student?')) return;
  try {
    await apiCall(`/students/${id}`, { method: 'DELETE' });
    showToast('Student deleted');
    loadStudents();
  } catch (err) {
    showToast(err.message, 'error');
  }
}

// Marks Management
async function loadAllMarks() {
  try {
    const data = await apiCall('/marks');
    const tbody = document.getElementById('teacherMarksTable').querySelector('tbody');
    tbody.innerHTML = data.data.map(m => `
      <tr>
        <td>${m.studentId}</td>
        <td>${m.subject}</td>
        <td>${m.examType}</td>
        <td>${m.marksObtained}/${m.totalMarks}</td>
        <td>${m.percentage}%</td>
        <td>
          <button class="btn-danger" style="padding:6px 12px;font-size:12px;" onclick="deleteMarks('${m._id}')">Delete</button>
        </td>
      </tr>
    `).join('');
  } catch (err) {
    showToast('Failed to load marks', 'error');
  }
}

function openAddMarksModal() {
  document.getElementById('modalBody').innerHTML = `
    <h3>Add Marks</h3>
    <form id="addMarksForm">
      <div class="form-group"><label>Student ID</label><input type="text" name="studentId" required></div>
      <div class="form-group"><label>Subject</label><input type="text" name="subject" required></div>
      <div class="form-group"><label>Exam Type</label><input type="text" name="examType" placeholder="e.g. Unit Test 1" required></div>
      <div class="form-group"><label>Marks Obtained</label><input type="number" name="marksObtained" required></div>
      <div class="form-group"><label>Total Marks</label><input type="number" name="totalMarks" required></div>
      <div class="form-group"><label>Exam Date</label><input type="date" name="examDate" required></div>
      <button type="submit" class="btn-primary">Add Marks</button>
    </form>
  `;
  document.getElementById('modal').style.display = 'flex';
  
  document.getElementById('addMarksForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    try {
      await apiCall('/marks', { method: 'POST', body: JSON.stringify(data) });
      showToast('Marks added successfully');
      closeModal();
      loadAllMarks();
    } catch (err) {
      showToast(err.message, 'error');
    }
  });
}

async function deleteMarks(id) {
  if (!confirm('Delete this record?')) return;
  try {
    await apiCall(`/marks/${id}`, { method: 'DELETE' });
    showToast('Marks deleted');
    loadAllMarks();
  } catch (err) {
    showToast(err.message, 'error');
  }
}

// Attendance Management
async function loadAllAttendance() {
  try {
    const data = await apiCall('/attendance');
    const tbody = document.getElementById('attendanceTable').querySelector('tbody');
    tbody.innerHTML = data.data.map(a => `
      <tr>
        <td>${a.studentId}</td>
        <td>${a.subject}</td>
        <td>${a.date}</td>
        <td><span style="color:${a.status==='present'?'#48bb78':'#fc8181'};font-weight:600;">${a.status}</span></td>
        <td></td>
      </tr>
    `).join('');
  } catch (err) {
    showToast('Failed to load attendance', 'error');
  }
}

function openMarkAttendanceModal() {
  document.getElementById('modalBody').innerHTML = `
    <h3>Mark Attendance</h3>
    <form id="markAttendanceForm">
      <div class="form-group"><label>Student ID</label><input type="text" name="studentId" required></div>
      <div class="form-group"><label>Subject</label><input type="text" name="subject" required></div>
      <div class="form-group"><label>Status</label>
        <select name="status" required>
          <option value="present">Present</option>
          <option value="absent">Absent</option>
        </select>
      </div>
      <div class="form-group"><label>Date</label><input type="date" name="date" required></div>
      <button type="submit" class="btn-primary">Mark Attendance</button>
    </form>
  `;
  document.getElementById('modal').style.display = 'flex';
  
  document.getElementById('markAttendanceForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    try {
      await apiCall('/attendance', { method: 'POST', body: JSON.stringify(data) });
      showToast('Attendance marked');
      closeModal();
      loadAllAttendance();
    } catch (err) {
      showToast(err.message, 'error');
    }
  });
}

// Approvals
async function loadApprovals() {
  try {
    const data = await apiCall('/approvals/pending');
    const count = data.data.length;
    document.getElementById('approvalCount').textContent = count;
    
    const tbody = document.getElementById('approvalsTable').querySelector('tbody');
    tbody.innerHTML = data.data.map(a => `
      <tr>
        <td>${a.studentName}</td>
        <td>${a.studentEmail}</td>
        <td>${new Date(a.requestedAt).toLocaleDateString()}</td>
        <td><span style="color:#f39c12;font-weight:600;">${a.status}</span></td>
        <td>
          <button class="btn-success" onclick="approveStudent('${a._id}')">Approve</button>
          <button class="btn-danger" onclick="rejectStudent('${a._id}')">Reject</button>
        </td>
      </tr>
    `).join('');
  } catch (err) {
    console.error('Failed to load approvals:', err);
  }
}

async function approveStudent(id) {
  try {
    await apiCall(`/approvals/${id}`, { method: 'PUT', body: JSON.stringify({ status: 'approved' }) });
    showToast('Student approved!');
    loadApprovals();
  } catch (err) {
    showToast(err.message, 'error');
  }
}

async function rejectStudent(id) {
  if (!confirm('Reject this student?')) return;
  try {
    await apiCall(`/approvals/${id}`, { method: 'PUT', body: JSON.stringify({ status: 'rejected' }) });
    showToast('Student rejected');
    loadApprovals();
  } catch (err) {
    showToast(err.message, 'error');
  }
}

// Export Report
async function exportReport(studentId) {
  try {
    const response = await fetch(`${API_BASE}/export/${studentId}`, {
      headers: { Authorization: `Bearer ${authToken}` }
    });
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `student_${studentId}_report.xlsx`;
    a.click();
    showToast('Report downloaded!');
  } catch (err) {
    showToast('Export failed', 'error');
  }
}

function closeModal() {
  document.getElementById('modal').style.display = 'none';
}
