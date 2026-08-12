import Tool from '../models/tool.js';
import User from '../models/user.js';

export const getAllTools = async (query = {}) => {
  // Can expand with pagination and filtering later
  return await Tool.find(query).populate('createdBy', 'username avatar');
};

export const getToolBySlug = async (slug) => {
  const tool = await Tool.findOne({ slug }).populate('createdBy', 'username avatar');
  if (!tool) {
    const error = new Error('Tool not found');
    error.statusCode = 404;
    throw error;
  }

  // Increment view count in background
  Tool.findByIdAndUpdate(tool._id, { $inc: { 'statistics.views': 1 } }).exec();

  return tool;
};

export const createTool = async (data, user) => {
  // Check if name or slug exists
  const conflictQuery = [{ name: data.name }];
  if (data.slug) {
    conflictQuery.push({ slug: data.slug });
  }

  const existing = await Tool.findOne({ $or: conflictQuery });
  if (existing) {
    const error = new Error('Tool with this name or slug already exists');
    error.statusCode = 400;
    throw error;
  }

  const isOfficial = user.role === 'admin';
  const status = user.role === 'admin' ? 'Approved' : 'Pending';

  const tool = await Tool.create({
    ...data,
    createdBy: user._id,
    isOfficial,
    status,
  });

  return tool;
};

export const updateTool = async (id, data, user) => {
  const tool = await Tool.findById(id);
  if (!tool) {
    const error = new Error('Tool not found');
    error.statusCode = 404;
    throw error;
  }

  // Check ownership or admin
  if (tool.createdBy.toString() !== user._id.toString() && user.role !== 'admin') {
    const error = new Error('Not authorized to update this tool');
    error.statusCode = 403;
    throw error;
  }

  // Check name/slug conflicts if they are being updated
  if (data.name || data.slug) {
    const conflictQuery = [];
    if (data.name) conflictQuery.push({ name: data.name });
    if (data.slug) conflictQuery.push({ slug: data.slug });

    const existing = await Tool.findOne({
      $or: conflictQuery,
      _id: { $ne: id },
    });

    if (existing) {
      const error = new Error('Tool name or slug already exists');
      error.statusCode = 400;
      throw error;
    }
  }

  const updatedTool = await Tool.findByIdAndUpdate(id, data, {
    returnDocument: 'after',
    runValidators: true,
  });

  if (!updatedTool) {
    const error = new Error('Tool not found');
    error.statusCode = 404;
    throw error;
  }

  return updatedTool;
};

export const deleteTool = async (id, user) => {
  const tool = await Tool.findById(id);
  if (!tool) {
    const error = new Error('Tool not found');
    error.statusCode = 404;
    throw error;
  }

  // Check ownership or admin
  if (tool.createdBy.toString() !== user._id.toString() && user.role !== 'admin') {
    const error = new Error('Not authorized to delete this tool');
    error.statusCode = 403;
    throw error;
  }

  await Tool.findByIdAndDelete(id);
  await User.updateMany(
    { 'bookmarks.tools': tool._id },
    { $pull: { 'bookmarks.tools': tool._id } }
  );

  return { message: 'Tool removed' };
};
