/**
 * JSON Database Utility
 * Provides CRUD operations for JSON file-based database
 * Collections: users, students, marks, attendance, subjects
 */

const fs = require('fs').promises;
const path = require('path');

const DB_DIR = path.join(__dirname, 'database');
const DB_FILES = {
  users: path.join(DB_DIR, 'users.json'),          // Teachers and Students login
  students: path.join(DB_DIR, 'students.json'),    // Student profiles
  marks: path.join(DB_DIR, 'marks.json'),          // Exam marks
  attendance: path.join(DB_DIR, 'attendance.json'), // Attendance records
  subjects: path.join(DB_DIR, 'subjects.json'),    // Subjects list
  approvals: path.join(DB_DIR, 'approvals.json')   // Student access approvals
};

/**
 * Initialize database - create directory and files if they don't exist
 */
async function initDB() {
  try {
    // Create database directory
    await fs.mkdir(DB_DIR, { recursive: true });
    
    // Create each collection file if it doesn't exist
    for (const [key, filepath] of Object.entries(DB_FILES)) {
      try {
        await fs.access(filepath);
      } catch {
        await fs.writeFile(filepath, JSON.stringify([], null, 2));
      }
    }
    
    console.log('✅ JSON Database initialized successfully');
  } catch (err) {
    console.error('❌ Database initialization error:', err.message);
    throw err;
  }
}

/**
 * Read data from a collection
 * @param {string} collection - Collection name (users, students, marks, etc.)
 * @returns {Array} Array of documents
 */
async function read(collection) {
  try {
    const data = await fs.readFile(DB_FILES[collection], 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    console.error(`Error reading ${collection}:`, err.message);
    return [];
  }
}

/**
 * Write data to a collection
 * @param {string} collection - Collection name
 * @param {Array} data - Data to write
 */
async function write(collection, data) {
  try {
    await fs.writeFile(DB_FILES[collection], JSON.stringify(data, null, 2));
  } catch (err) {
    console.error(`Error writing ${collection}:`, err.message);
    throw err;
  }
}

/**
 * Find one document matching query
 * @param {string} collection - Collection name
 * @param {Object} query - Query object
 * @returns {Object|null} Found document or null
 */
async function findOne(collection, query) {
  const data = await read(collection);
  return data.find(item => {
    return Object.entries(query).every(([key, value]) => item[key] === value);
  }) || null;
}

/**
 * Find all documents matching query
 * @param {string} collection - Collection name
 * @param {Object} query - Query object (optional)
 * @returns {Array} Array of matching documents
 */
async function find(collection, query = {}) {
  const data = await read(collection);
  if (Object.keys(query).length === 0) return data;
  
  return data.filter(item => {
    return Object.entries(query).every(([key, value]) => {
      // Support for regex queries
      if (typeof value === 'object' && value.$regex) {
        return new RegExp(value.$regex, value.$options || '').test(item[key]);
      }
      return item[key] === value;
    });
  });
}

/**
 * Insert one document
 * @param {string} collection - Collection name
 * @param {Object} doc - Document to insert
 * @returns {Object} Inserted document with _id
 */
async function insertOne(collection, doc) {
  const data = await read(collection);
  const { v4: uuidv4 } = require('uuid');
  
  const newDoc = {
    _id: uuidv4(),
    ...doc,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  data.push(newDoc);
  await write(collection, data);
  return newDoc;
}

/**
 * Insert many documents
 * @param {string} collection - Collection name
 * @param {Array} docs - Array of documents to insert
 * @returns {Array} Array of inserted documents with _id
 */
async function insertMany(collection, docs) {
  const data = await read(collection);
  const { v4: uuidv4 } = require('uuid');
  
  const newDocs = docs.map(doc => ({
    _id: uuidv4(),
    ...doc,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }));
  
  data.push(...newDocs);
  await write(collection, data);
  return newDocs;
}

/**
 * Update one document
 * @param {string} collection - Collection name
 * @param {Object} query - Query to find document
 * @param {Object} update - Fields to update
 * @returns {Object|null} Updated document or null
 */
async function updateOne(collection, query, update) {
  const data = await read(collection);
  const index = data.findIndex(item => {
    return Object.entries(query).every(([key, value]) => item[key] === value);
  });
  
  if (index === -1) return null;
  
  data[index] = {
    ...data[index],
    ...update,
    updatedAt: new Date().toISOString()
  };
  
  await write(collection, data);
  return data[index];
}

/**
 * Delete one document
 * @param {string} collection - Collection name
 * @param {Object} query - Query to find document
 * @returns {Object|null} Deleted document or null
 */
async function deleteOne(collection, query) {
  const data = await read(collection);
  const index = data.findIndex(item => {
    return Object.entries(query).every(([key, value]) => item[key] === value);
  });
  
  if (index === -1) return null;
  
  const deleted = data.splice(index, 1)[0];
  await write(collection, data);
  return deleted;
}

/**
 * Delete many documents
 * @param {string} collection - Collection name
 * @param {Object} query - Query to match documents (optional)
 * @returns {Object} Result with deletedCount
 */
async function deleteMany(collection, query = {}) {
  const data = await read(collection);
  const remaining = data.filter(item => {
    return !Object.entries(query).every(([key, value]) => item[key] === value);
  });
  
  const deletedCount = data.length - remaining.length;
  await write(collection, remaining);
  return { deletedCount };
}

/**
 * Count documents matching query
 * @param {string} collection - Collection name
 * @param {Object} query - Query object (optional)
 * @returns {number} Count of matching documents
 */
async function count(collection, query = {}) {
  const results = await find(collection, query);
  return results.length;
}

// Export all functions
module.exports = {
  initDB,
  read,
  write,
  findOne,
  find,
  insertOne,
  insertMany,
  updateOne,
  deleteOne,
  deleteMany,
  count
};
