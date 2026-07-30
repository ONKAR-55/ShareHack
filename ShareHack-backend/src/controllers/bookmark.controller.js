import User from '../models/user.js';
import Tool from '../models/tool.js';
import Playbook from '../models/playbook.js';
import Strategy from '../models/strategy.js';

// Get all bookmarks for the logged-in user
export const getBookmarks = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id)
      .populate('bookmarks.tools', 'name slug shortDescription category')
      .populate('bookmarks.playbooks', 'title slug shortDescription category')
      .populate('bookmarks.strategies', 'title slug shortDescription category');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json(user.bookmarks);
  } catch (error) {
    next(error);
  }
};

// Add a bookmark
export const addBookmark = async (req, res, next) => {
  try {
    const { type, id } = req.params;
    
    if (!['tools', 'playbooks', 'strategies'].includes(type)) {
      return res.status(400).json({ message: 'Invalid bookmark type' });
    }

    // Verify if the resource exists
    let resourceExists = false;
    if (type === 'tools') resourceExists = await Tool.exists({ _id: id });
    if (type === 'playbooks') resourceExists = await Playbook.exists({ _id: id });
    if (type === 'strategies') resourceExists = await Strategy.exists({ _id: id });

    if (!resourceExists) {
      return res.status(404).json({ message: 'Resource not found' });
    }

    const user = await User.findById(req.user._id);

    // Check if already bookmarked
    if (user.bookmarks[type].includes(id)) {
      return res.status(400).json({ message: 'Already bookmarked' });
    }

    user.bookmarks[type].push(id);
    await user.save();

    // Optionally increment bookmark stats on the resource
    if (type === 'tools') await Tool.findByIdAndUpdate(id, { $inc: { 'statistics.bookmarks': 1 } });
    if (type === 'playbooks') await Playbook.findByIdAndUpdate(id, { $inc: { 'statistics.bookmarks': 1 } });
    if (type === 'strategies') await Strategy.findByIdAndUpdate(id, { $inc: { 'statistics.bookmarks': 1 } });

    res.status(200).json({ message: 'Bookmark added successfully', bookmarks: user.bookmarks });
  } catch (error) {
    next(error);
  }
};

// Remove a bookmark
export const removeBookmark = async (req, res, next) => {
  try {
    const { type, id } = req.params;

    if (!['tools', 'playbooks', 'strategies'].includes(type)) {
      return res.status(400).json({ message: 'Invalid bookmark type' });
    }

    const user = await User.findById(req.user._id);

    // Remove from array
    user.bookmarks[type] = user.bookmarks[type].filter(
      (bookmarkId) => bookmarkId.toString() !== id
    );
    await user.save();

    // Optionally decrement bookmark stats on the resource
    if (type === 'tools') await Tool.findByIdAndUpdate(id, { $inc: { 'statistics.bookmarks': -1 } });
    if (type === 'playbooks') await Playbook.findByIdAndUpdate(id, { $inc: { 'statistics.bookmarks': -1 } });
    if (type === 'strategies') await Strategy.findByIdAndUpdate(id, { $inc: { 'statistics.bookmarks': -1 } });

    res.status(200).json({ message: 'Bookmark removed successfully', bookmarks: user.bookmarks });
  } catch (error) {
    next(error);
  }
};
