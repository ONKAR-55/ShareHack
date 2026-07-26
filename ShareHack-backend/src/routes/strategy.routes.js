import express from 'express';
import {
  getStrategies,
  getStrategyBySlug,
  createStrategy,
  updateStrategy,
  deleteStrategy,
} from '../controllers/strategy.controller.js';
import { protect, optionalAuth } from '../middleware/auth.middleware.js';

const router = express.Router();

router.get('/', optionalAuth, getStrategies);
router.get('/:slug', optionalAuth, getStrategyBySlug);

router.post('/create-strategy', protect, createStrategy);
router.patch('/update-strategy/:id', protect, updateStrategy);
router.delete('/delete-strategy/:id', protect, deleteStrategy);

export default router;
