/**
 * Student Controller
 * Teachers can manage student records (CRUD operations)
 */

const db = require('../db');

/**
 * Get all students
 * GET /api/students
 * Teacher only
 */
exports.getAllStudents = async (req, res) => {
  try {
    const { division, semester, search } = req.query;
    
    let students = await db.find('students');
    
    // Apply filters
    if (division) {
      students = students.filter(s => s.division === division);
    }
    if (semester) {
      students = students.filter(s => s.semester === parseInt(semester));
    }
    if (search) {
      const searchLower = search.toLowerCase();
      students = students.filter(s => 
        s.name.toLowerCase().includes(searchLower) ||
        s.studentId.toLowerCase().includes(searchLower) ||
        s.email.toLowerCase().includes(searchLower)
      );
    }
    
    // Sort by student ID
    students.sort((a, b) => a.studentId.localeCompare(b.studentId));
    
    res.json({
      success: true,
      count: students.length,
      data: students
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

/**
 * Get single student
 * GET /api/students/:id
 */
exports.getStudent = async (req, res) => {
  try {
    const student = await db.findOne('students', { _id: req.params.id });
    
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      });
    }
    
    res.json({
      success: true,
      data: student
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

/**
 * Create new student
 * POST /api/students
 * Teacher only
 */
exports.createStudent = async (req, res) => {
  try {
    const { 
      name, studentId, email, division, semester, 
      course, phone, address 
    } = req.body;
    
    // Validate required fields
    if (!name || !studentId || !email || !division || !semester) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields'
      });
    }
    
    // Check if student ID or email already exists
    const existingId = await db.findOne('students', { studentId });
    if (existingId) {
      return res.status(409).json({
        success: false,
        message: 'Student ID already exists'
      });
    }
    
    const existingEmail = await db.findOne('students', { email: email.toLowerCase() });
    if (existingEmail) {
      return res.status(409).json({
        success: false,
        message: 'Email already exists'
      });
    }
    
    // Create student
    const student = await db.insertOne('students', {
      name,
      studentId,
      email: email.toLowerCase(),
      division,
      semester: parseInt(semester),
      course: course || 'Computer Science Engineering',
      phone: phone || '',
      address: address || '',
      isActive: true,
      createdBy: req.user._id
    });
    
    res.status(201).json({
      success: true,
      message: 'Student created successfully',
      data: student
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

/**
 * Update student
 * PUT /api/students/:id
 * Teacher only
 */
exports.updateStudent = async (req, res) => {
  try {
    const student = await db.updateOne(
      'students',
      { _id: req.params.id },
      req.body
    );
    
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Student updated successfully',
      data: student
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

/**
 * Delete student
 * DELETE /api/students/:id
 * Teacher only
 */
exports.deleteStudent = async (req, res) => {
  try {
    // Soft delete - set isActive to false
    const student = await db.updateOne(
      'students',
      { _id: req.params.id },
      { isActive: false }
    );
    
    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Student deleted successfully'
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};
