import Playbook from '../models/playbook.js';
import User from '../models/user.js';

export const getAllPlaybooks = async (query = {}) => {
  return await Playbook.find(query)
    .populate('createdBy', 'username avatar')
    .populate('recommendedTools', 'name slug shortDescription');
};

export const getPlaybookBySlug = async (slug) => {
  const playbook = await Playbook.findOne({ slug })
    .populate('createdBy', 'username avatar')
    .populate('recommendedTools', 'name slug shortDescription')
    .populate('steps.recommendedTools', 'name slug');
    
  if (!playbook) {
    const error = new Error('Playbook not found');
    error.statusCode = 404;
    throw error;
  }

  // Increment view count
  Playbook.findByIdAndUpdate(playbook._id, { $inc: { 'statistics.views': 1 } }).exec();

  return playbook;
};

export const createPlaybook = async (data, user) => {
  // Check if title or slug exists
  const conflictQuery = [{ title: data.title }];
  if (data.slug) {
    conflictQuery.push({ slug: data.slug });
  }

  const existing = await Playbook.findOne({ $or: conflictQuery });
  if (existing) {
    const error = new Error('Playbook with this title or slug already exists');
    error.statusCode = 400;
    throw error;
  }

  const isOfficial = user.role === 'admin';
  const status = user.role === 'admin' ? 'Published' : 'Draft';

  const playbook = await Playbook.create({
    ...data,
    createdBy: user._id,
    isOfficial,
    status,
  });

  return playbook;
};

export const updatePlaybook = async (id, data, user) => {
  const playbook = await Playbook.findById(id);
  if (!playbook) {
    const error = new Error('Playbook not found');
    error.statusCode = 404;
    throw error;
  }

  if (playbook.createdBy.toString() !== user._id.toString() && user.role !== 'admin') {
    const error = new Error('Not authorized to update this playbook');
    error.statusCode = 403;
    throw error;
  }

  if (data.title || data.slug) {
    const conflictQuery = [];
    if (data.title) conflictQuery.push({ title: data.title });
    if (data.slug) conflictQuery.push({ slug: data.slug });

    const existing = await Playbook.findOne({
      $or: conflictQuery,
      _id: { $ne: id },
    });

    if (existing) {
      const error = new Error('Playbook title or slug already exists');
      error.statusCode = 400;
      throw error;
    }
  }

  const updatedPlaybook = await Playbook.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });

  return updatedPlaybook;
};

export const deletePlaybook = async (id, user) => {
  const playbook = await Playbook.findById(id);
  if (!playbook) {
    const error = new Error('Playbook not found');
    error.statusCode = 404;
    throw error;
  }

  if (playbook.createdBy.toString() !== user._id.toString() && user.role !== 'admin') {
    const error = new Error('Not authorized to delete this playbook');
    error.statusCode = 403;
    throw error;
  }

  await Playbook.findByIdAndDelete(id);
  await User.updateMany(
    { 'bookmarks.playbooks': id },
    { $pull: { 'bookmarks.playbooks': id } }
  );
  return { message: 'Playbook removed' };
};
