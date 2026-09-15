const Task = require('../models/Task');
const mongoose = require('mongoose');

async function createTask(req, res) {
  try {
    const userId = req.user;
    const { title, description, dueDate, completed } = req.body;
    if (!title) return res.status(400).json({ message: 'Title is required' });

    const task = new Task({
      user: userId,
      title,
      description,
      dueDate: dueDate ? new Date(dueDate) : undefined,
      completed: !!completed,
    });

    await task.save();
    return res.status(201).json(task);
  } catch (err) {
    console.error('createTask error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
}

async function getTasks(req, res) {
  try {
    const userId = req.user;
    const tasks = await Task.find({ user: userId }).sort({ createdAt: -1 });
    return res.json(tasks);
  } catch (err) {
    console.error('getTasks error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
}

async function updateTask(req, res) {
  try {
    const userId = req.user;
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ message: 'Invalid ID' });

    const task = await Task.findById(id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    if (task.user.toString() !== userId) return res.status(403).json({ message: 'Forbidden' });

    // Prevent client from changing the user field
    const { title, description, dueDate, completed } = req.body;
    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (dueDate !== undefined) task.dueDate = dueDate ? new Date(dueDate) : undefined;
    if (completed !== undefined) task.completed = !!completed;

    await task.save();
    return res.json(task);
  } catch (err) {
    console.error('updateTask error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
}

async function deleteTask(req, res) {
  try {
    const userId = req.user;
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ message: 'Invalid ID' });

    const task = await Task.findById(id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    if (task.user.toString() !== userId) return res.status(403).json({ message: 'Forbidden' });

    await task.remove();
    return res.json({ message: 'Deleted' });
  } catch (err) {
    console.error('deleteTask error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
}

module.exports = { createTask, getTasks, updateTask, deleteTask };
