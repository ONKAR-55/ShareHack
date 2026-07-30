import express from 'express';
import {
  getPlaybooks,
  getPlaybookBySlug,
  createPlaybook,
  updatePlaybook,
  deletePlaybook,
} from '../controllers/playbook.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

router.get('/', getPlaybooks);
router.get('/:slug', getPlaybookBySlug);

router.post('/', protect, createPlaybook);
router.patch('/:id', protect, updatePlaybook);
router.delete('/:id', protect, deletePlaybook);

export default router;
