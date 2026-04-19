const db = require('../db');

// Get attendance records
exports.getAttendance = async (req, res) => {
  try {
    const { studentId, subject } = req.query;
    let records = await db.read('attendance');
    if (studentId) records = records.filter(a => a.studentId === studentId);
    if (subject) records = records.filter(a => a.subject === subject);
    records.sort((a, b) => new Date(b.date) - new Date(a.date));
    res.json({ success: true, data: records });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Mark attendance (Teacher only)
exports.markAttendance = async (req, res) => {
  try {
    const { studentId, subject, status, date } = req.body;
    if (!studentId || !subject || !status) {
      return res.status(400).json({ success: false, message: 'Missing fields' });
    }
    const attendance = await db.insertOne('attendance', {
      studentId, subject, status, date: date || new Date().toISOString().split('T')[0],
      markedBy: req.user._id
    });
    res.status(201).json({ success: true, data: attendance });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Update attendance
exports.updateAttendance = async (req, res) => {
  try {
    const updated = await db.updateOne('attendance', { _id: req.params.id }, req.body);
    if (!updated) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, data: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
