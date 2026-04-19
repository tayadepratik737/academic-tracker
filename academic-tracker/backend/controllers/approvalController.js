const db = require('../db');

// Get all pending approvals (Teacher only)
exports.getPendingApprovals = async (req, res) => {
  try {
    const approvals = await db.find('approvals', { status: 'pending' });
    res.json({ success: true, data: approvals });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Approve/Reject student access (Teacher only)
exports.updateApprovalStatus = async (req, res) => {
  try {
    const { status } = req.body; // 'approved' or 'rejected'
    if (!['approved', 'rejected'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }
    const approval = await db.updateOne('approvals', { _id: req.params.id }, {
      status, approvedBy: req.user._id, approvedAt: new Date().toISOString()
    });
    if (!approval) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, message: `Student ${status}`, data: approval });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Check my approval status (Student)
exports.getMyApprovalStatus = async (req, res) => {
  try {
    const approval = await db.findOne('approvals', { studentId: req.user._id });
    res.json({ success: true, data: approval });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
