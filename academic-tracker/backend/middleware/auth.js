/**
 * Authentication Middleware
 * Protects routes and verifies JWT tokens
 * Implements role-based access control
 */

const jwt = require('jsonwebtoken');
const db = require('../db');

/**
 * Protect routes - verify JWT token
 * Adds user object to req.user
 */
const protect = async (req, res, next) => {
  let token;
  
  // Check if token exists in Authorization header
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  }
  
  if (!token) {
    return res.status(401).json({ 
      success: false, 
      message: 'Not authorized. Please login to access this resource.' 
    });
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Find user by ID from token
    const user = await db.findOne('users', { _id: decoded.id });
    
    if (!user) {
      return res.status(401).json({ 
        success: false, 
        message: 'User not found. Token is invalid.' 
      });
    }
    
    if (!user.isActive) {
      return res.status(403).json({ 
        success: false, 
        message: 'Your account has been deactivated.' 
      });
    }
    
    // Remove password from user object
    const { password, ...userData } = user;
    req.user = userData;
    
    next();
  } catch (err) {
    return res.status(401).json({ 
      success: false, 
      message: 'Invalid or expired token. Please login again.' 
    });
  }
};

/**
 * Authorize specific roles
 * @param {...string} roles - Allowed roles (e.g., 'teacher', 'student')
 */
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Access denied. Only ${roles.join(' or ')} can access this resource.`
      });
    }
    next();
  };
};

/**
 * Check if student has approval from teacher
 * Only for student routes that require teacher approval
 */
const requireApproval = async (req, res, next) => {
  try {
    // Only check for students
    if (req.user.role !== 'student') {
      return next();
    }
    
    // Find approval record
    const approval = await db.findOne('approvals', { studentId: req.user._id });
    
    if (!approval || approval.status !== 'approved') {
      return res.status(403).json({
        success: false,
        message: 'Your access is pending teacher approval. Please contact your teacher.'
      });
    }
    
    next();
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { protect, authorize, requireApproval };
