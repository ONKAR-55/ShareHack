import express from 'express';
import {
  getTools,
  getToolBySlug,
  createTool,
  updateTool,
  deleteTool,
} from '../controllers/tool.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

router.get('/', getTools);
router.get('/:slug', getToolBySlug);

router.post('/', protect, createTool);
router.patch('/:id', protect, updateTool);
router.delete('/:id', protect, deleteTool);

export default router;
