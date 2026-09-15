const Opportunity = require('../models/Opportunity');
const Profile = require('../models/Profile');
const mongoose = require('mongoose');
const { matchOpportunity } = require('../services/matchingService');
const { prioritizeOpportunity } = require('../services/prioritizationService');

async function createOpportunity(req, res) {
  try {
    const {
      title,
      type,
      description,
      organization,
      deadline,
      eligibility,
      skills,
      link,
      sourceText,
    } = req.body;

    if (!title) return res.status(400).json({ message: 'Title is required' });

    const opp = new Opportunity({
      user: req.user,
      title,
      type,
      description,
      organization,
      deadline: deadline ? new Date(deadline) : undefined,
      eligibility: Array.isArray(eligibility) ? eligibility : (eligibility ? [eligibility] : []),
      skills: Array.isArray(skills) ? skills : (skills ? [skills] : []),
      link,
      sourceText,
    });

    await opp.save();

    if (req.user) {
      try {
        const profile = await Profile.findOne({ user: req.user }).lean();

        if (profile) {
          const matchData = await matchOpportunity(profile, opp.toObject());
          const priorityData = await prioritizeOpportunity(opp.toObject(), matchData);

          opp.matchScore = matchData?.matchScore ?? null;
          opp.matchReason = matchData?.reason ?? null;
          opp.matchedSkills = Array.isArray(matchData?.matchedSkills) ? matchData.matchedSkills : [];
          opp.missingSkills = Array.isArray(matchData?.missingSkills) ? matchData.missingSkills : [];
          opp.priority = priorityData?.priority ?? null;
          opp.priorityReason = priorityData?.reason ?? null;

          await opp.save();
        }
      } catch (aiErr) {
        console.error('AI opportunity enrichment failed:', aiErr);
      }
    }

    return res.status(201).json(opp);
  } catch (err) {
    console.error('createOpportunity error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
}

async function getOpportunities(req, res) {
  try {
    const list = await Opportunity.find({ user: req.user }).sort({ createdAt: -1 });
    return res.json(list);
  } catch (err) {
    console.error('getOpportunities error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
}

async function getOpportunityById(req, res) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid ID' });
    }
    const opp = await Opportunity.findOne({ _id: id, user: req.user });
    if (!opp) return res.status(404).json({ message: 'Opportunity not found' });
    return res.json(opp);
  } catch (err) {
    console.error('getOpportunityById error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
}

async function updateOpportunity(req, res) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid ID' });
    }

    const body = { ...req.body, updatedAt: Date.now() };
    if (body.deadline) body.deadline = new Date(body.deadline);

    const opp = await Opportunity.findOneAndUpdate(
      { _id: id, user: req.user },
      body,
      { new: true }
    );
    if (!opp) return res.status(404).json({ message: 'Opportunity not found' });
    return res.json(opp);
  } catch (err) {
    console.error('updateOpportunity error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
}

async function deleteOpportunity(req, res) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid ID' });
    }

    const opp = await Opportunity.findOneAndDelete({ _id: id, user: req.user });
    if (!opp) return res.status(404).json({ message: 'Opportunity not found' });
    return res.json({ message: 'Deleted' });
  } catch (err) {
    console.error('deleteOpportunity error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
}

module.exports = {
  createOpportunity,
  getOpportunities,
  getOpportunityById,
  updateOpportunity,
  deleteOpportunity,
};
