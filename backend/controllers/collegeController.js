const College = require('../models/College');
const demoColleges = require('../utils/demoColleges');
const { isDbConnected } = require('../utils/dbState');

const normalizeCollege = (college) => {
  if (!college) return null;
  const doc = college.toObject ? college.toObject() : college;
  return { ...doc, _id: String(doc._id) };
};

const getColleges = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const pageSize = Number(req.query.limit) || 10;
    const keyword = req.query.keyword || '';

    if (isDbConnected()) {
      const query = keyword
        ? {
            $or: [
              { name: { $regex: keyword, $options: 'i' } },
              { district: { $regex: keyword, $options: 'i' } },
              { location: { $regex: keyword, $options: 'i' } }
            ]
          }
        : {};

      const colleges = await College.find(query)
        .sort({ rating: -1 })
        .skip((page - 1) * pageSize)
        .limit(pageSize);

      const total = await College.countDocuments(query);

      return res.json({
        colleges: colleges.map(normalizeCollege),
        page,
        pages: Math.ceil(total / pageSize) || 1,
        total
      });
    }

    let filtered = [...demoColleges];
    if (keyword) {
      const q = keyword.toLowerCase();
      filtered = filtered.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.district.toLowerCase().includes(q) ||
          (c.location && c.location.toLowerCase().includes(q))
      );
    }

    const start = (page - 1) * pageSize;
    const paginated = filtered.slice(start, start + pageSize);

    res.json({
      colleges: paginated,
      page,
      pages: Math.ceil(filtered.length / pageSize) || 1,
      total: filtered.length
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getCollegeById = async (req, res) => {
  try {
    const { id } = req.params;

    if (isDbConnected()) {
      const college = await College.findById(id);
      if (college) {
        return res.json(normalizeCollege(college));
      }
      return res.status(404).json({ message: 'College not found' });
    }

    const college = demoColleges.find((c) => c._id === id);
    if (college) {
      return res.json(college);
    }
    return res.status(404).json({ message: 'College not found' });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(404).json({ message: 'College not found' });
    }
    res.status(500).json({ message: error.message });
  }
};

const createCollege = async (req, res) => {
  try {
    if (!isDbConnected()) {
      return res.status(503).json({ message: 'Database not available' });
    }
    const newCollege = await College.create(req.body);
    res.status(201).json(normalizeCollege(newCollege));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateCollege = async (req, res) => {
  try {
    if (!isDbConnected()) {
      return res.status(503).json({ message: 'Database not available' });
    }
    const college = await College.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (college) {
      res.json(normalizeCollege(college));
    } else {
      res.status(404).json({ message: 'College not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteCollege = async (req, res) => {
  try {
    if (!isDbConnected()) {
      return res.status(503).json({ message: 'Database not available' });
    }
    const college = await College.findByIdAndDelete(req.params.id);
    if (college) {
      res.json({ message: 'College removed' });
    } else {
      res.status(404).json({ message: 'College not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getColleges,
  getCollegeById,
  createCollege,
  updateCollege,
  deleteCollege
};
