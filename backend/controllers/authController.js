const jwt = require('jsonwebtoken');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'secret123', {
    expiresIn: '30d'
  });
};

// Demo users (in-memory storage)
let demoUsers = [];

const registerUser = async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    // Check if user exists in demo
    const userExists = demoUsers.find(u => u.email === email);
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Create demo user
    const newUser = {
      _id: Date.now().toString(),
      name,
      email,
      phone,
      password,
      role: 'student',
      appliedColleges: [],
      wishlistColleges: [],
      recentlyViewedColleges: []
    };
    demoUsers.push(newUser);

    res.status(201).json({
      _id: newUser._id,
      name: newUser.name,
      email: newUser.email,
      phone: newUser.phone,
      role: newUser.role,
      token: generateToken(newUser._id)
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find demo user
    const user = demoUsers.find(u => u.email === email && u.password === password);

    if (user) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        token: generateToken(user._id)
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getUserProfile = (req, res) => {
  try {
    const user = demoUsers.find(u => u._id === req.user._id);
    if (user) {
      res.json(user);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateUserProfile = (req, res) => {
  try {
    const userIndex = demoUsers.findIndex(u => u._id === req.user._id);
    if (userIndex !== -1) {
      demoUsers[userIndex] = {
        ...demoUsers[userIndex],
        name: req.body.name || demoUsers[userIndex].name,
        email: req.body.email || demoUsers[userIndex].email,
        phone: req.body.phone || demoUsers[userIndex].phone,
        address: req.body.address || demoUsers[userIndex].address
      };
      res.json(demoUsers[userIndex]);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  registerUser,
  loginUser,
  getUserProfile,
  updateUserProfile
};
