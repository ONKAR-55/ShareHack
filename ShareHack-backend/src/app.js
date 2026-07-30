import express from 'express';
import cors from 'cors';
import { errorHandler, notFound } from './middleware/errorHandler.js';
import authRoutes from './routes/auth.routes.js';
import toolRoutes from './routes/tool.routes.js';
import playbookRoutes from './routes/playbook.routes.js';
import strategyRoutes from './routes/strategy.routes.js';
import bookmarkRoutes from './routes/bookmark.routes.js';
import searchRoutes from './routes/search.routes.js';
import adminRoutes from './routes/admin.routes.js';
import env from './config/env.js';

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Basic route
app.get('/api', (req, res) => {
  res.send('ShareHack API is running...');
});

app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    database: 'Connected',
    environment: env.NODE_ENV,
  });
});

// Authentication Routes
app.use('/api/auth', authRoutes);

// Main Resource Routes
app.use('/api/tools', toolRoutes);
app.use('/api/playbooks', playbookRoutes);
app.use('/api/strategies', strategyRoutes);
app.use('/api/bookmarks', bookmarkRoutes);
app.use('/api/search', searchRoutes);
app.use('/api/admin', adminRoutes);

// Error Handling Middleware
app.use(notFound);
app.use(errorHandler);

export default app;
