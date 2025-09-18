const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const { postSummary, getSummary, deleteSummary } = require('../controllers/summaryController');
const router = express.Router();


router.post('/post-summary',authMiddleware,postSummary)
router.get('/get-summary',authMiddleware,getSummary)
router.delete('/:id',authMiddleware,deleteSummary)

module.exports =router