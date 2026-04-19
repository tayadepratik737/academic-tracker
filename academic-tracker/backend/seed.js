/**
 * Database Seeder - Creates demo data
 * Run: npm run seed
 */

require('dotenv').config();
const bcrypt = require('bcryptjs');
const db = require('./db');

async function seed() {
  await db.initDB();
  console.log('Seeding database...');

  // Clear existing data
  await Promise.all([
    db.write('users', []),
    db.write('students', []),
    db.write('marks', []),
    db.write('attendance', []),
    db.write('subjects', []),
    db.write('approvals', [])
  ]);

  // Create Teachers
  const teachers = await db.insertMany('users', [
    {
      name: 'Dr. Sarah Johnson',
      email: 'teacher@demo.com',
      password: await bcrypt.hash('teacher123', 12),
      role: 'teacher',
      isActive: true
    }
  ]);

  // Create Students
  const studentUsers = await db.insertMany('users', [
    {
      name: 'Pratik Desai',
      email: 'pratik@student.com',
      password: await bcrypt.hash('student123', 12),
      role: 'student',
      studentId: 'ST001',
      division: 'A',
      semester: 6,
      isActive: true
    },
    {
      name: 'Sneha Sharma',
      email: 'sneha@student.com',
      password: await bcrypt.hash('student123', 12),
      role: 'student',
      studentId: 'ST002',
      division: 'A',
      semester: 6,
      isActive: true
    }
  ]);

  // Create Student Profiles
  const students = await db.insertMany('students', [
    {
      name: 'Pratik Desai',
      studentId: 'ST001',
      email: 'pratik@student.com',
      division: 'A',
      semester: 6,
      course: 'Computer Science Engineering',
      phone: '9876543210',
      address: 'Pune, Maharashtra',
      isActive: true
    },
    {
      name: 'Sneha Sharma',
      studentId: 'ST002',
      email: 'sneha@student.com',
      division: 'A',
      semester: 6,
      course: 'Computer Science Engineering',
      phone: '9876543211',
      address: 'Mumbai, Maharashtra',
      isActive: true
    }
  ]);

  // Create Approvals (Approved)
  await db.insertMany('approvals', [
    {
      studentId: studentUsers[0]._id,
      studentName: 'Pratik Desai',
      studentEmail: 'pratik@student.com',
      status: 'approved',
      requestedAt: new Date().toISOString(),
      approvedBy: teachers[0]._id,
      approvedAt: new Date().toISOString()
    },
    {
      studentId: studentUsers[1]._id,
      studentName: 'Sneha Sharma',
      studentEmail: 'sneha@student.com',
      status: 'approved',
      requestedAt: new Date().toISOString(),
      approvedBy: teachers[0]._id,
      approvedAt: new Date().toISOString()
    }
  ]);

  // Create Subjects
  const subjects = ['Data Structures', 'Database Management', 'Operating Systems', 'Computer Networks', 'Web Development'];
  await db.insertMany('subjects', subjects.map(name => ({ name })));

  // Create Marks
  const markData = [];
  students.forEach(student => {
    subjects.forEach(subject => {
      for (let i = 1; i <= 3; i++) {
        const obtained = Math.floor(Math.random() * 30) + 65;
        markData.push({
          studentId: student.studentId,
          subject,
          examType: `Unit Test ${i}`,
          marksObtained: obtained,
          totalMarks: 100,
          percentage: parseFloat(obtained.toFixed(2)),
          examDate: new Date(2026, i, 15).toISOString(),
          addedBy: teachers[0]._id
        });
      }
    });
  });
  await db.insertMany('marks', markData);

  // Create Attendance
  const attendanceData = [];
  students.forEach(student => {
    subjects.forEach(subject => {
      for (let day = 1; day <= 30; day++) {
        attendanceData.push({
          studentId: student.studentId,
          subject,
          status: Math.random() > 0.15 ? 'present' : 'absent',
          date: new Date(2026, 3, day).toISOString().split('T')[0],
          markedBy: teachers[0]._id
        });
      }
    });
  });
  await db.insertMany('attendance', attendanceData);

  console.log('✅ Seeding complete!');
  console.log('\n📝 Demo Credentials:');
  console.log('Teacher Login: teacher@demo.com / teacher123');
  console.log('Student Login: pratik@student.com / student123');
  console.log('Student Login: sneha@student.com / student123');
  process.exit(0);
}

seed().catch(e => {
  console.error('Seed error:', e);
  process.exit(1);
});
