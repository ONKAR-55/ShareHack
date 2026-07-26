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

router.post('/create-tool', protect, createTool);
router.patch('/update-tool/:id', protect, updateTool);
router.delete('/delete-tool/:id', protect, deleteTool);

export default router;
