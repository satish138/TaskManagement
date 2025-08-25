const express = require('express');
const { auth, adminAuth } = require('../middleware/auth');
const {
  validateCreateTask,
  validateTaskStatus,
  handleValidationErrors
} = require('../middleware/validation');
const {
  getAllTasks,
  getTaskById,
  createTask,
  updateTaskStatus,
  updateTask,
  deleteTask,
  getTaskStats
} = require('../controllers/taskController');

const router = express.Router();

// All routes require authentication
router.use(auth);

// Task routes
router.get('/', getAllTasks);
router.get('/stats', getTaskStats);
router.get('/:id', getTaskById);
router.post('/', validateCreateTask, handleValidationErrors, createTask);
router.patch('/:id/status', validateTaskStatus, handleValidationErrors, updateTaskStatus);

// Admin only routes
router.put('/:id', adminAuth, updateTask);
router.delete('/:id', adminAuth, deleteTask);

module.exports = router;
