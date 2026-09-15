const { runAgent } = require('../services/agentService');

async function agentController(req, res) {
  try {
    const { message } = req.body || {};

    if (!message || !String(message).trim()) {
      return res.status(400).json({ message: 'message is required' });
    }

    const userId = req.user;
    const response = await runAgent(userId, message);

    return res.status(200).json({ response });
  } catch (error) {
    console.error('Agent request error:', error);
    const message = error && error.message ? error.message : 'Agent request failed';
    return res.status(500).json({ message: `Agent request failed: ${message}` });
  }
}

module.exports = {
  agentController,
};
