const Application = require('../models/Application');
const College = require('../models/College');
const { isDbConnected } = require('../utils/dbState');

const demoApplications = [];

const validateApplicationPayload = (body) => {
  const { college, fullName, email, phone, course, collegeName } = body;
  const errors = [];

  if (!college) errors.push('College is required');
  if (!fullName || !fullName.trim()) errors.push('Student name is required');
  if (!email || !email.trim()) errors.push('Email is required');
  if (!phone || !phone.trim()) errors.push('Phone number is required');
  if (!course || !course.trim()) errors.push('Course is required');
  if (!collegeName || !collegeName.trim()) errors.push('College name is required');

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push('Invalid email address');
  }

  return errors;
};

const createApplication = async (req, res) => {
  try {
    const { college, fullName, email, phone, course, collegeName, address } = req.body;
    const errors = validateApplicationPayload(req.body);

    if (errors.length) {
      return res.status(400).json({ message: errors.join(', ') });
    }

    if (isDbConnected()) {
      const collegeExists = await College.findById(college);
      if (!collegeExists) {
        return res.status(404).json({ message: 'College not found' });
      }

      const existing = await Application.findOne({ user: req.user._id, college });
      if (existing) {
        return res.status(400).json({ message: 'You have already applied to this college' });
      }

      const application = await Application.create({
        user: req.user._id,
        college,
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        course: course.trim(),
        collegeName: collegeName.trim(),
        address: address ? address.trim() : undefined
      });

      await application.populate('college', 'name logo district');
      return res.status(201).json(application);
    }

    const duplicate = demoApplications.find(
      (app) => app.user === req.user._id && app.college === college
    );
    if (duplicate) {
      return res.status(400).json({ message: 'You have already applied to this college' });
    }

    const application = {
      _id: String(Date.now()),
      user: req.user._id,
      college,
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      course: course.trim(),
      collegeName: collegeName.trim(),
      address: address ? address.trim() : '',
      status: 'pending',
      paymentStatus: 'pending',
      createdAt: new Date().toISOString()
    };

    demoApplications.push(application);
    res.status(201).json(application);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getApplications = async (req, res) => {
  try {
    if (isDbConnected()) {
      const applications = await Application.find({ user: req.user._id })
        .populate('college', 'name logo district')
        .sort({ createdAt: -1 });
      return res.json(applications);
    }

    const applications = demoApplications.filter((app) => app.user === req.user._id);
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllApplications = async (req, res) => {
  try {
    if (isDbConnected()) {
      const applications = await Application.find()
        .populate('user', 'name email')
        .populate('college', 'name logo district')
        .sort({ createdAt: -1 });
      return res.json(applications);
    }

    res.json(demoApplications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateApplicationStatus = async (req, res) => {
  try {
    const { status, paymentStatus } = req.body;

    if (isDbConnected()) {
      const application = await Application.findById(req.params.id);
      if (!application) {
        return res.status(404).json({ message: 'Application not found' });
      }
      if (status) application.status = status;
      if (paymentStatus) application.paymentStatus = paymentStatus;
      const updated = await application.save();
      return res.json(updated);
    }

    const index = demoApplications.findIndex((app) => app._id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ message: 'Application not found' });
    }
    if (status) demoApplications[index].status = status;
    if (paymentStatus) demoApplications[index].paymentStatus = paymentStatus;
    res.json(demoApplications[index]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createApplication,
  getApplications,
  getAllApplications,
  updateApplicationStatus
};
