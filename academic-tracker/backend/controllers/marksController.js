const db = require('../db');

// Get all marks or filter by student
exports.getMarks = async (req, res) => {
  try {
    const { studentId, subject } = req.query;
    let marks = await db.read('marks');
    if (studentId) marks = marks.filter(m => m.studentId === studentId);
    if (subject) marks = marks.filter(m => m.subject === subject);
    marks.sort((a, b) => new Date(b.examDate) - new Date(a.examDate));
    res.json({ success: true, data: marks });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Add marks (Teacher only)
exports.addMarks = async (req, res) => {
  try {
    const { studentId, subject, examType, marksObtained, totalMarks, examDate } = req.body;
    if (!studentId || !subject || marksObtained === undefined || !totalMarks) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }
    const marks = await db.insertOne('marks', {
      studentId, subject, examType: examType || 'Unit Test',
      marksObtained: parseInt(marksObtained), totalMarks: parseInt(totalMarks),
      percentage: parseFloat(((marksObtained / totalMarks) * 100).toFixed(2)),
      examDate: examDate || new Date().toISOString(), addedBy: req.user._id
    });
    res.status(201).json({ success: true, message: 'Marks added', data: marks });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Update marks (Teacher only)
exports.updateMarks = async (req, res) => {
  try {
    const updated = await db.updateOne('marks', { _id: req.params.id }, req.body);
    if (!updated) return res.status(404).json({ success: false, message: 'Record not found' });
    res.json({ success: true, data: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Delete marks (Teacher only)
exports.deleteMarks = async (req, res) => {
  try {
    await db.deleteOne('marks', { _id: req.params.id });
    res.json({ success: true, message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
