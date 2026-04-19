/**
 * Authentication Controller
 * Handles user registration, login, and profile management
 */

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../db');

/**
 * Generate JWT token
 * @param {string} id - User ID
 * @returns {string} JWT token
 */
const signToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN
  });
};

/**
 * Register new user (Teacher or Student)
 * POST /api/auth/register
 */
exports.register = async (req, res) => {
  try {
    const { name, email, password, role, studentId, division, semester } = req.body;
    
    // Validate required fields
    if (!name || !email || !password || !role) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, email, password, and role'
      });
    }
    
    // Validate role
    if (!['teacher', 'student'].includes(role)) {
      return res.status(400).json({
        success: false,
        message: 'Role must be either teacher or student'
      });
    }
    
    // Check if user already exists
    const existingUser = await db.findOne('users', { email: email.toLowerCase() });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'Email already registered. Please login.'
      });
    }
    
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);
    
    // Create user
    const user = await db.insertOne('users', {
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      role,
      studentId: role === 'student' ? studentId : undefined,
      division: role === 'student' ? division : undefined,
      semester: role === 'student' ? semester : undefined,
      isActive: true
    });
    
    // If student, create approval request
    if (role === 'student') {
      await db.insertOne('approvals', {
        studentId: user._id,
        studentName: name,
        studentEmail: email,
        status: 'pending', // pending, approved, rejected
        requestedAt: new Date().toISOString()
      });
    }
    
    // Generate token
    const token = signToken(user._id);
    
    // Remove password from response
    const { password: pwd, ...userData } = user;
    
    res.status(201).json({
      success: true,
      message: role === 'student' 
        ? 'Registration successful! Your access is pending teacher approval.' 
        : 'Registration successful!',
      token,
      user: userData
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

/**
 * Login user
 * POST /api/auth/login
 */
exports.login = async (req, res) => {
  try {
    const { email, password, role } = req.body;
    
    // Validate input
    if (!email || !password || !role) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email, password, and role'
      });
    }
    
    // Find user by email and role
    const user = await db.findOne('users', { 
      email: email.toLowerCase(),
      role: role
    });
    
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials or wrong login portal'
      });
    }
    
    // Check password
    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }
    
    // Check if account is active
    if (!user.isActive) {
      return res.status(403).json({
        success: false,
        message: 'Your account has been deactivated. Please contact admin.'
      });
    }
    
    // Generate token
    const token = signToken(user._id);
    
    // Remove password from response
    const { password: pwd, ...userData } = user;
    
    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: userData
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

/**
 * Get current logged in user
 * GET /api/auth/me
 */
exports.getMe = async (req, res) => {
  res.json({
    success: true,
    user: req.user
  });
};

/**
 * Update user profile
 * PUT /api/auth/profile
 */
exports.updateProfile = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    const updates = {};
    if (name) updates.name = name;
    if (email) updates.email = email.toLowerCase();
    if (password) {
      updates.password = await bcrypt.hash(password, 12);
    }
    
    const updatedUser = await db.updateOne(
      'users', 
      { _id: req.user._id }, 
      updates
    );
    
    const { password: pwd, ...userData } = updatedUser;
    
    res.json({
      success: true,
      message: 'Profile updated successfully',
      user: userData
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};
