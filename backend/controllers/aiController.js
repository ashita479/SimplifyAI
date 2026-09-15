const { extractOpportunity } = require('../services/aiService');

async function extractOpportunityController(req, res) {
  try {
    const { rawText } = req.body || {};

    if (!rawText || !String(rawText).trim()) {
      return res.status(400).json({ message: 'rawText is required' });
    }

    const opportunity = await extractOpportunity(rawText);
    return res.status(200).json(opportunity);
  } catch (error) {
    return res.status(500).json({ message: 'AI extraction failed' });
  }
}

module.exports = {
  extractOpportunityController,
};
