const ExcelJS = require('exceljs');
const db = require('../db');

exports.exportStudentReport = async (req, res) => {
  try {
    const studentId = req.params.studentId;
    const student = await db.findOne('students', { studentId });
    if (!student) return res.status(404).json({ success: false, message: 'Student not found' });
    
    const marks = await db.find('marks', { studentId });
    const attendance = await db.find('attendance', { studentId });
    
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Student Report');
    
    // Student Info
    worksheet.addRow(['STUDENT ACADEMIC REPORT']);
    worksheet.addRow([]);
    worksheet.addRow(['Name:', student.name]);
    worksheet.addRow(['Student ID:', student.studentId]);
    worksheet.addRow(['Division:', student.division]);
    worksheet.addRow(['Semester:', student.semester]);
    worksheet.addRow([]);
    
    // Marks
    worksheet.addRow(['MARKS']);
    worksheet.addRow(['Subject', 'Exam Type', 'Marks', 'Total', 'Percentage', 'Date']);
    marks.forEach(m => {
      worksheet.addRow([m.subject, m.examType, m.marksObtained, m.totalMarks, m.percentage + '%', m.examDate?.split('T')[0]]);
    });
    worksheet.addRow([]);
    
    // Attendance
    worksheet.addRow(['ATTENDANCE']);
    worksheet.addRow(['Subject', 'Status', 'Date']);
    attendance.forEach(a => {
      worksheet.addRow([a.subject, a.status, a.date]);
    });
    
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', `attachment; filename=student_${studentId}_report.xlsx`);
    
    await workbook.xlsx.write(res);
    res.end();
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
