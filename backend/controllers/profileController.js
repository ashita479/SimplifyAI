const Profile = require('../models/Profile');

async function saveProfile(req, res) {
  try {
    const userId = req.user;
    const { year, branch, skills, interests, targetRoles } = req.body;

    // Normalize array fields: accept arrays or comma-separated strings
    const normalize = (val) => {
      if (!val) return [];
      if (Array.isArray(val)) return val;
      if (typeof val === 'string') return val.split(',').map(s => s.trim()).filter(Boolean);
      return [];
    };

    const profileData = {
      year: year || undefined,
      branch: branch || undefined,
      skills: normalize(skills),
      interests: normalize(interests),
      targetRoles: normalize(targetRoles),
      updatedAt: Date.now(),
    };

    let profile = await Profile.findOne({ user: userId });
    if (profile) {
      // Update only allowed fields
      profile.year = profileData.year !== undefined ? profileData.year : profile.year;
      profile.branch = profileData.branch !== undefined ? profileData.branch : profile.branch;
      profile.skills = profileData.skills;
      profile.interests = profileData.interests;
      profile.targetRoles = profileData.targetRoles;
      profile.updatedAt = profileData.updatedAt;
      await profile.save();
      return res.json(profile);
    }

    // Create new profile (do not allow client to set user)
    const newProfile = new Profile({ user: userId, ...profileData, createdAt: Date.now() });
    await newProfile.save();
    return res.status(201).json(newProfile);
  } catch (err) {
    console.error('saveProfile error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
}

async function getProfile(req, res) {
  try {
    const userId = req.user;
    const profile = await Profile.findOne({ user: userId }).populate('user', 'name email');
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }
    return res.json(profile);
  } catch (err) {
    console.error('getProfile error:', err);
    return res.status(500).json({ message: 'Server error' });
  }
}

module.exports = { saveProfile, getProfile };
