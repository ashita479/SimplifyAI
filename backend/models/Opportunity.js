const mongoose = require('mongoose');

const opportunitySchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  title: { type: String, required: true },
  type: { type: String },
  description: { type: String },
  organization: { type: String },
  deadline: { type: Date },
  eligibility: { type: [String], default: [] },
  skills: { type: [String], default: [] },
  link: { type: String },
  sourceText: { type: String },
  matchScore: { type: Number, min: 0, max: 100, default: null },
  matchReason: { type: String, default: null },
  matchedSkills: { type: [String], default: [] },
  missingSkills: { type: [String], default: [] },
  priority: { type: String, enum: ['High', 'Medium', 'Low'], default: null },
  priorityReason: { type: String, default: null },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Opportunity', opportunitySchema);
