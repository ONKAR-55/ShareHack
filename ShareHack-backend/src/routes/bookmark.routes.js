import express from 'express';
import {
  getBookmarks,
  addBookmark,
  removeBookmark,
} from '../controllers/bookmark.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = express.Router();

router.use(protect); // All bookmark routes require authentication

router.get('/', getBookmarks);
router.post('/:type/:id', addBookmark);
router.delete('/:type/:id', removeBookmark);

export default router;
