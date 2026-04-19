const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const studentController = require('../controllers/studentController');
const marksController = require('../controllers/marksController');
const attendanceController = require('../controllers/attendanceController');
const approvalController = require('../controllers/approvalController');
const excelExport = require('../utils/excelExport');

// Student routes
router.route('/students')
  .get(protect, authorize('teacher'), studentController.getAllStudents)
  .post(protect, authorize('teacher'), studentController.createStudent);

router.route('/students/:id')
  .get(protect, studentController.getStudent)
  .put(protect, authorize('teacher'), studentController.updateStudent)
  .delete(protect, authorize('teacher'), studentController.deleteStudent);

// Marks routes
router.route('/marks')
  .get(protect, marksController.getMarks)
  .post(protect, authorize('teacher'), marksController.addMarks);

router.route('/marks/:id')
  .put(protect, authorize('teacher'), marksController.updateMarks)
  .delete(protect, authorize('teacher'), marksController.deleteMarks);

// Attendance routes
router.route('/attendance')
  .get(protect, attendanceController.getAttendance)
  .post(protect, authorize('teacher'), attendanceController.markAttendance);

router.route('/attendance/:id')
  .put(protect, authorize('teacher'), attendanceController.updateAttendance);

// Approval routes
router.get('/approvals/pending', protect, authorize('teacher'), approvalController.getPendingApprovals);
router.put('/approvals/:id', protect, authorize('teacher'), approvalController.updateApprovalStatus);
router.get('/approvals/me', protect, authorize('student'), approvalController.getMyApprovalStatus);

// Export routes
router.get('/export/:studentId', protect, authorize('teacher'), excelExport.exportStudentReport);

module.exports = router;
