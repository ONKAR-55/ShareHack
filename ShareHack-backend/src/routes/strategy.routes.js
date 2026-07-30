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

router.post('/', protect, createStrategy);
router.patch('/:id', protect, updateStrategy);
router.delete('/:id', protect, deleteStrategy);

export default router;
