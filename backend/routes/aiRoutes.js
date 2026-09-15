const express = require('express');
const auth = require('../middleware/authMiddleware');
const { extractOpportunityController } = require('../controllers/aiController');

const router = express.Router();

router.post('/extract', auth, extractOpportunityController);

module.exports = router;
