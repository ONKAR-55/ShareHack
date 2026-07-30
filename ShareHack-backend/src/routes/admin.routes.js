import express from 'express';
import {
  getUsers,
  updateUser,
  deleteUser,
  getPendingContent,
  updateContentStatus,
  getDashboardStats,
} from '../controllers/admin.controller.js';
import { protect } from '../middleware/auth.middleware.js';
import { authorize } from '../middleware/role.middleware.js';

const router = express.Router();

// All admin routes are protected and require 'admin' role
router.use(protect);
router.use(authorize('admin'));

// Dashboard Stats
router.get('/stats', getDashboardStats);

// User Management
router.get('/users', getUsers);
router.patch('/users/:id', updateUser);
router.delete('/users/:id', deleteUser);

// Content Moderation
router.get('/pending-content', getPendingContent);
router.patch('/content/:type/:id/status', updateContentStatus);

export default router;
