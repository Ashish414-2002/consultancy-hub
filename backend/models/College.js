const mongoose = require('mongoose');

const collegeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  logo: {
    type: String,
    required: true
  },
  image: {
    type: String,
    required: true
  },
  district: {
    type: String,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  rating: {
    type: Number,
    min: 0,
    max: 5,
    default: 0
  },
  shortDescription: {
    type: String,
    required: true
  },
  fullDescription: {
    type: String,
    required: true
  },
  establishmentYear: {
    type: Number
  },
  affiliation: {
    type: String
  },
  accreditation: {
    type: String
  },
  website: {
    type: String
  },
  facilities: {
    campus: [String],
    hostel: [String],
    library: [String],
    laboratories: [String],
    sports: [String],
    scholarships: [String],
    transport: [String]
  },
  gallery: [{
    type: String
  }],
  videos: [{
    title: String,
    url: String
  }],
  admissionTimeline: [{
    step: String,
    description: String
  }],
  eligibility: {
    qualification: [String],
    entranceExams: [String],
    percentage: String,
    reservation: [String],
    age: String
  },
  departments: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Department'
  }],
  courses: [String],
  placements: {
    highestPackage: String,
    averagePackage: String,
    placementPercentage: Number,
    topCompanies: [String],
    statistics: [{
      year: Number,
      placed: Number,
      highest: String,
      average: String
    }],
    alumniStories: [{
      name: String,
      course: String,
      company: String,
      package: String,
      image: String
    }]
  },
  reviews: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Review'
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('College', collegeSchema);
