const express = require('express');
const router = express.Router();
const {
  createReview,
  getReviewsByCollege,
  likeReview
} = require('../controllers/reviewController');
const { protect } = require('../middleware/auth');

router.route('/').post(protect, createReview);
router.route('/college/:collegeId').get(getReviewsByCollege);
router.route('/:id/like').put(protect, likeReview);

module.exports = router;
