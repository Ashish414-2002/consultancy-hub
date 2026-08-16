const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const path = require('path');
const mongoose = require('mongoose');

dotenv.config();

const app = express();
const { setDbConnected } = require('./utils/dbState');
const demoColleges = require('./utils/demoColleges');
const College = require('./models/College');

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Server is running!',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'demo'
  });
});

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/colleges', require('./routes/collegeRoutes'));
app.use('/api/applications', require('./routes/applicationRoutes'));
app.use('/api/reviews', require('./routes/reviewRoutes'));

const frontendPath = path.join(__dirname, '../frontend');

app.get('/', (req, res) => {
  res.sendFile(path.join(frontendPath, 'index.html'));
});

app.use(express.static(frontendPath));

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

const seedIfEmpty = async () => {
  const count = await College.countDocuments();
  if (count > 0) {
    console.log(`Colleges collection has ${count} records`);
    return;
  }

  const uniqueByName = [];
  const seen = new Set();
  for (const college of demoColleges) {
    if (!seen.has(college.name)) {
      seen.add(college.name);
      const { _id, ...data } = college;
      uniqueByName.push(data);
    }
  }

  await College.insertMany(uniqueByName);
  console.log(`Seeded ${uniqueByName.length} colleges`);
};

const startServer = async () => {
  try {
    if (process.env.MONGODB_URI) {
      await mongoose.connect(process.env.MONGODB_URI);
      setDbConnected(true);
      console.log(`MongoDB Connected: ${mongoose.connection.host}`);
      await seedIfEmpty();
    } else {
      console.log('MONGODB_URI not set - running in demo mode');
    }
  } catch (dbErr) {
    console.log('MongoDB not available - running in demo mode');
    setDbConnected(false);
  }

  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Open website: http://localhost:${PORT}/index.html`);
    console.log(`Frontend folder: ${frontendPath}`);
  });
};

startServer();
