const Profile = require('../models/Profile');
const Opportunity = require('../models/Opportunity');
const Application = require('../models/Application');
const Task = require('../models/Task');

async function getProfile(userId) {
  if (!userId) return null;
  return Profile.findOne({ user: userId }).lean();
}

async function getOpportunities(userId) {
  if (!userId) return [];
  return Opportunity.find({ user: userId }).sort({ createdAt: -1 }).lean();
}

async function getApplications(userId) {
  if (!userId) return [];
  return Application.find({ user: userId })
    .populate('opportunity')
    .lean();
}

async function getUpcomingDeadlines(userId) {
  if (!userId) return [];

  return Opportunity.find({
    user: userId,
    deadline: { $gte: new Date() },
  })
    .sort({ deadline: 1 })
    .lean();
}

async function createTask(userId, title, description, dueDate) {
  return Task.create({
    user: userId,
    title,
    description,
    dueDate,
  });
}

async function updateApplicationStatus(userId, applicationId, status) {
  const allowedStatuses = ['saved', 'applied', 'rejected', 'selected'];

  if (!allowedStatuses.includes(status)) {
    throw new Error('Invalid application status.');
  }

  const application = await Application.findOneAndUpdate(
    { _id: applicationId, user: userId },
    {
      status,
      updatedAt: new Date(),
    },
    { new: true }
  ).populate('opportunity');

  return application;
}

module.exports = {
  getProfile,
  getOpportunities,
  getApplications,
  getUpcomingDeadlines,
  createTask,
  updateApplicationStatus,
};
