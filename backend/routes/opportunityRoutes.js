const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const {
  createOpportunity,
  getOpportunities,
  getOpportunityById,
  updateOpportunity,
  deleteOpportunity,
} = require('../controllers/opportunityController');

router.post('/', auth, createOpportunity);
router.get('/', auth, getOpportunities);
router.get('/:id', auth, getOpportunityById);
router.put('/:id', auth, updateOpportunity);
router.delete('/:id', auth, deleteOpportunity);

module.exports = router;
