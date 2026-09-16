const express = require('express');
const cors = require('cors');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(__dirname, '.env') });

const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const profileRoutes = require('./routes/profileRoutes');
const opportunityRoutes = require('./routes/opportunityRoutes');
const taskRoutes = require('./routes/taskRoutes');
const applicationRoutes = require('./routes/applicationRoutes');
const aiRoutes = require('./routes/aiRoutes');
const agentRoutes = require('./routes/agentRoutes');
const authMiddleware = require('./middleware/authMiddleware');

const app = express();

app.use(express.json());
app.use(cors());

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ message: 'Opportunities backend is running' });
});

// Auth routes
app.use('/api/auth', authRoutes);

// Profile routes
app.use('/api/profile', profileRoutes);

// Opportunity routes
app.use('/api/opportunities', opportunityRoutes);

// Task routes
app.use('/api/tasks', taskRoutes);

// Application routes
app.use('/api/applications', applicationRoutes);

// AI routes
app.use('/api/ai', aiRoutes);

// Agent routes (protected)
app.use('/api/agent', authMiddleware, agentRoutes);

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

startServer();
