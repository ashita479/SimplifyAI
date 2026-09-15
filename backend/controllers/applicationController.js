const Application = require('../models/Application');
const mongoose = require('mongoose');

async function createApplication(req, res) {
  try {
    const userId = req.user;
    const { opportunity, status, appliedAt } = req.body;
    if (!opportunity) return res.status(400).json({ message: 'Opportunity is required' });
    if (!mongoose.Types.ObjectId.isValid(opportunity)) return res.status(400).json({ message: 'Invalid opportunity ID' });

    const app = new Application({
      user: userId,
      opportunity,
      status: status || undefined,
      appliedAt: appliedAt ? new Date(appliedAt) : undefined,
    });

    await app.save();
    return res.status(201).json(app);
  } catch (err) {
    console.error('createApplication error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
}

async function getApplications(req, res) {
  try {
    const userId = req.user;
    const apps = await Application.find({ user: userId }).populate('opportunity');
    return res.json(apps);
  } catch (err) {
    console.error('getApplications error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
}

async function updateApplicationStatus(req, res) {
  try {
    const userId = req.user;
    const { id } = req.params;
    const { status } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ message: 'Invalid ID' });
    if (!status || !['saved', 'applied', 'rejected', 'selected'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const app = await Application.findById(id);
    if (!app) return res.status(404).json({ message: 'Application not found' });
    if (app.user.toString() !== userId) return res.status(403).json({ message: 'Forbidden' });

    app.status = status;
    if (status === 'applied') app.appliedAt = Date.now();
    app.updatedAt = Date.now();
    await app.save();

    const populated = await app.populate('opportunity');
    return res.json(populated);
  } catch (err) {
    console.error('updateApplicationStatus error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
}

module.exports = { createApplication, getApplications, updateApplicationStatus };
