const Task = require('../models/Task');

// Get all tasks (admin sees all, users see only their own)
const getAllTasks = async (req, res) => {
  try {
    let tasks;
    const query = {};

    // Filter by user role
    if (req.user.role !== 'admin') {
      query.createdBy = req.user._id;
    }

    // Add status filter if provided
    if (req.query.status) {
      query.status = req.query.status;
    }

    // Add search filter if provided
    if (req.query.search) {
      query.$or = [
        { heading: { $regex: req.query.search, $options: 'i' } },
        { description: { $regex: req.query.search, $options: 'i' } }
      ];
    }

    tasks = await Task.find(query)
      .populate('createdBy', 'username email')
      .populate('assignedTo', 'username email')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: tasks,
      count: tasks.length
    });

  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Internal server error while fetching tasks' 
    });
  }
};

// Get single task
const getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id)
      .populate('createdBy', 'username email')
      .populate('assignedTo', 'username email');
    
    if (!task) {
      return res.status(404).json({ 
        success: false, 
        message: 'Task not found' 
      });
    }

    // Check if user has permission to view this task
    if (req.user.role !== 'admin' && task.createdBy._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ 
        success: false, 
        message: 'Access denied' 
      });
    }

    res.json({
      success: true,
      data: task
    });

  } catch (error) {
    console.error('Get task error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Internal server error while fetching task' 
    });
  }
};

// Create new task
const createTask = async (req, res) => {
  try {
    const { heading, description, assignedTo } = req.body;

    // Validate input
    if (!heading || heading.trim() === '') {
      return res.status(400).json({ 
        success: false, 
        message: 'Heading is required' 
      });
    }

    const taskData = {
      heading: heading.trim(),
      description: description ? description.trim() : '',
      createdBy: req.user._id
    };

    // Only admin can assign tasks to other users
    if (assignedTo && req.user.role === 'admin') {
      taskData.assignedTo = assignedTo;
    } else if (!assignedTo) {
      // If no assignment, assign to creator
      taskData.assignedTo = req.user._id;
    }

    const task = new Task(taskData);
    await task.save();

    const populatedTask = await Task.findById(task._id)
      .populate('createdBy', 'username email')
      .populate('assignedTo', 'username email');

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: populatedTask
    });

  } catch (error) {
    console.error('Create task error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Internal server error while creating task' 
    });
  }
};

// Update task status
const updateTaskStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ 
        success: false, 
        message: 'Task not found' 
      });
    }

    // Check if user has permission to update this task
    if (req.user.role !== 'admin' && task.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ 
        success: false, 
        message: 'Access denied' 
      });
    }

    // Validate status
    if (!['TO_DO', 'IN_PROGRESS', 'DONE'].includes(status)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid status. Must be TO_DO, IN_PROGRESS, or DONE' 
      });
    }

    task.status = status;
    await task.save();

    const updatedTask = await Task.findById(task._id)
      .populate('createdBy', 'username email')
      .populate('assignedTo', 'username email');

    res.json({
      success: true,
      message: 'Task status updated successfully',
      data: updatedTask
    });

  } catch (error) {
    console.error('Update task status error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Internal server error while updating task status' 
    });
  }
};

// Update task (admin only)
const updateTask = async (req, res) => {
  try {
    const { heading, description, assignedTo, status } = req.body;
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ 
        success: false, 
        message: 'Task not found' 
      });
    }

    // Validate status if provided
    if (status && !['TO_DO', 'IN_PROGRESS', 'DONE'].includes(status)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid status. Must be TO_DO, IN_PROGRESS, or DONE' 
      });
    }

    // Update fields if provided
    if (heading !== undefined) task.heading = heading.trim();
    if (description !== undefined) task.description = description.trim();
    if (assignedTo !== undefined) task.assignedTo = assignedTo;
    if (status !== undefined) task.status = status;

    await task.save();

    const updatedTask = await Task.findById(task._id)
      .populate('createdBy', 'username email')
      .populate('assignedTo', 'username email');

    res.json({
      success: true,
      message: 'Task updated successfully',
      data: updatedTask
    });

  } catch (error) {
    console.error('Update task error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Internal server error while updating task' 
    });
  }
};

// Delete task (admin only)
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ 
        success: false, 
        message: 'Task not found' 
      });
    }

    await Task.findByIdAndDelete(req.params.id);
    
    res.json({
      success: true,
      message: 'Task deleted successfully'
    });

  } catch (error) {
    console.error('Delete task error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Internal server error while deleting task' 
    });
  }
};

// Get task statistics
const getTaskStats = async (req, res) => {
  try {
    const query = {};
    
    // Filter by user role
    if (req.user.role !== 'admin') {
      query.createdBy = req.user._id;
    }

    const totalTasks = await Task.countDocuments(query);
    const todoTasks = await Task.countDocuments({ ...query, status: 'TO_DO' });
    const inProgressTasks = await Task.countDocuments({ ...query, status: 'IN_PROGRESS' });
    const doneTasks = await Task.countDocuments({ ...query, status: 'DONE' });

    const stats = {
      total: totalTasks,
      todo: todoTasks,
      inProgress: inProgressTasks,
      done: doneTasks,
      completionRate: totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0
    };

    res.json({
      success: true,
      data: stats
    });

  } catch (error) {
    console.error('Get task stats error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Internal server error while fetching task statistics' 
    });
  }
};

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTaskStatus,
  updateTask,
  deleteTask,
  getTaskStats
};
