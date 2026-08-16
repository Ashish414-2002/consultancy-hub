const express = require('express');
const router = express.Router();
const {
  createApplication,
  getApplications,
  getAllApplications,
  updateApplicationStatus
} = require('../controllers/applicationController');
const { protect, admin } = require('../middleware/auth');

router.route('/').post(protect, createApplication).get(protect, getApplications);
router.route('/all').get(protect, admin, getAllApplications);
router.route('/:id').put(protect, admin, updateApplicationStatus);

module.exports = router;
