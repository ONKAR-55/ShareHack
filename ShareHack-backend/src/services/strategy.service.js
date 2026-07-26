import Strategy from '../models/strategy.js';

export const getAllStrategies = async (query = {}, user = null) => {
  // Only show public strategies unless the user is the creator or an admin
  const baseQuery = { ...query };
  
  if (!user || user.role !== 'admin') {
    const accessQuery = [{ visibility: 'Public' }];
    if (user) {
      accessQuery.push({ createdBy: user._id });
    }
    baseQuery.$or = accessQuery;
  }

  return await Strategy.find(baseQuery)
    .populate('createdBy', 'username avatar');
};

export const getStrategyBySlug = async (slug, user = null) => {
  const strategy = await Strategy.findOne({ slug })
    .populate('createdBy', 'username avatar')
    .populate('steps.customTools', 'name slug');
    
  if (!strategy) {
    const error = new Error('Strategy not found');
    error.statusCode = 404;
    throw error;
  }

  // Check visibility access
  if (
    strategy.visibility === 'Private' &&
    (!user || (strategy.createdBy._id.toString() !== user._id.toString() && user.role !== 'admin'))
  ) {
    const error = new Error('Not authorized to view this strategy');
    error.statusCode = 403;
    throw error;
  }

  // Increment view count
  Strategy.findByIdAndUpdate(strategy._id, { $inc: { 'statistics.views': 1 } }).exec();

  return strategy;
};

export const createStrategy = async (data, user) => {
  const conflictQuery = [{ title: data.title }];
  if (data.slug) {
    conflictQuery.push({ slug: data.slug });
  }

  const existing = await Strategy.findOne({ $or: conflictQuery });
  if (existing) {
    const error = new Error('Strategy with this title or slug already exists');
    error.statusCode = 400;
    throw error;
  }

  const strategy = await Strategy.create({
    ...data,
    createdBy: user._id,
  });

  return strategy;
};

export const updateStrategy = async (id, data, user) => {
  const strategy = await Strategy.findById(id);
  if (!strategy) {
    const error = new Error('Strategy not found');
    error.statusCode = 404;
    throw error;
  }

  if (strategy.createdBy.toString() !== user._id.toString() && user.role !== 'admin') {
    const error = new Error('Not authorized to update this strategy');
    error.statusCode = 403;
    throw error;
  }

  if (data.title || data.slug) {
    const conflictQuery = [];
    if (data.title) conflictQuery.push({ title: data.title });
    if (data.slug) conflictQuery.push({ slug: data.slug });

    const existing = await Strategy.findOne({
      $or: conflictQuery,
      _id: { $ne: id },
    });

    if (existing) {
      const error = new Error('Strategy title or slug already exists');
      error.statusCode = 400;
      throw error;
    }
  }

  const updatedStrategy = await Strategy.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });

  return updatedStrategy;
};

export const deleteStrategy = async (id, user) => {
  const strategy = await Strategy.findById(id);
  if (!strategy) {
    const error = new Error('Strategy not found');
    error.statusCode = 404;
    throw error;
  }

  if (strategy.createdBy.toString() !== user._id.toString() && user.role !== 'admin') {
    const error = new Error('Not authorized to delete this strategy');
    error.statusCode = 403;
    throw error;
  }

  await Strategy.findByIdAndDelete(id);
  return { message: 'Strategy removed' };
};
