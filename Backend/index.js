
require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const postRoutes = require('./routes/posts');

const app = express();

// Middleware
const allowedOrigins = [
  'http://localhost:5173',
  process.env.CLIENT_URL
].filter(Boolean);

app.use(cors({
  origin: allowedOrigins
}));

app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/posts', postRoutes);

// Health check
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'SocialMERN Backend is running!'
  });
});

// Port
const PORT = process.env.PORT || 5000;


// console.log(
//   'MongoDB hostname:',
//   process.env.MONGO_URI?.split('@')[1]?.split('/')[0]
// );

app.use((err, req, res, next) => {
  console.error('UPLOAD / API ERROR:', err);

  res.status(err.status || 500).json({
    message: err.message || 'Internal Server Error'
  });
});

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected successfully');

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });
