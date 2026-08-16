const mongoose = require('mongoose');

const departmentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  college: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'College',
    required: true
  },
  fees: {
    admissionFee: Number,
    semesterFee: Number,
    hostelFee: Number,
    examFee: Number,
    totalYearly: Number
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Department', departmentSchema);
