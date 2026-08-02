import User from '../models/user.js';
import generateToken from '../utils/generateToken.js';

export const registerService = async ({ username, email, password }) => {
  // Check if email or username already exists
  const existingUser = await User.findOne({
    $or: [{ email }, { username }],
  });

  if (existingUser) {
    const field = existingUser.email === email ? 'Email' : 'Username';
    const error = new Error(`${field} is already taken`);
    error.statusCode = 400;
    throw error;
  }

  // Create user (password hashing is handled by Mongoose pre-save hook)
  const user = await User.create({
    username,
    email,
    password,
  });

  // Generate JWT
  const token = generateToken(user._id, user.role);

  // Exclude password from return object
  const userObj = user.toObject();
  delete userObj.password;

  return { user: userObj, token };
};

export const loginService = async ({ email, password }) => {
  // Find user by email
  const user = await User.findOne({ email });

  if (!user) {
    const error = new Error('Invalid email or password');
    error.statusCode = 401;
    throw error;
  }

  // Check if account is active
  if (!user.isActive) {
    const error = new Error('Your account has been deactivated');
    error.statusCode = 403;
    throw error;
  }

  // Compare password using instance method
  const isMatch = await user.comparePassword(password);

  if (!isMatch) {
    const error = new Error('Invalid email or password');
    error.statusCode = 401;
    throw error;
  }

  // Update lastLogin timestamp
  user.lastLogin = new Date();
  await user.save();

  // Generate JWT
  const token = generateToken(user._id, user.role);

  const userObj = user.toObject();
  delete userObj.password;

  const mongoose = await import('mongoose');
  const strategiesCount = await mongoose.default.model('Strategy').countDocuments({ createdBy: user._id });
  const playbooksCount = await mongoose.default.model('Playbook').countDocuments({ createdBy: user._id });
  const toolsCount = await mongoose.default.model('Tool').countDocuments({ createdBy: user._id });

  const bookmarksCount = 
    (user.bookmarks?.strategies?.length || 0) + 
    (user.bookmarks?.playbooks?.length || 0) + 
    (user.bookmarks?.tools?.length || 0);

  userObj.stats = {
    strategies: strategiesCount,
    playbooks: playbooksCount,
    tools: toolsCount,
    bookmarks: bookmarksCount
  };

  return { user: userObj, token };
};

export const getProfileService = async (userId) => {
  const user = await User.findById(userId).select('-password');
  if (!user) {
    const error = new Error('User not found');
    error.statusCode = 404;
    throw error;
  }

  const Strategy = import('mongoose').then(m => m.default.model('Strategy')).catch(() => null);
  const Playbook = import('mongoose').then(m => m.default.model('Playbook')).catch(() => null);
  const Tool = import('mongoose').then(m => m.default.model('Tool')).catch(() => null);
  
  // Or simpler, just use mongoose.model
  const mongoose = await import('mongoose');
  const strategiesCount = await mongoose.default.model('Strategy').countDocuments({ createdBy: userId });
  const playbooksCount = await mongoose.default.model('Playbook').countDocuments({ createdBy: userId });
  const toolsCount = await mongoose.default.model('Tool').countDocuments({ createdBy: userId });

  const bookmarksCount = 
    (user.bookmarks?.strategies?.length || 0) + 
    (user.bookmarks?.playbooks?.length || 0) + 
    (user.bookmarks?.tools?.length || 0);

  const userObj = user.toObject();
  userObj.stats = {
    strategies: strategiesCount,
    playbooks: playbooksCount,
    tools: toolsCount,
    bookmarks: bookmarksCount
  };

  return userObj;
};

export const updateProfileService = async (userId, updateData) => {
  // If username or email is being updated, verify uniqueness
  if (updateData.email || updateData.username) {
    const conflictQuery = [];
    if (updateData.email) conflictQuery.push({ email: updateData.email });
    if (updateData.username) conflictQuery.push({ username: updateData.username });

    const existingUser = await User.findOne({
      $or: conflictQuery,
      _id: { $ne: userId },
    });

    if (existingUser) {
      const field = existingUser.email === updateData.email ? 'Email' : 'Username';
      const error = new Error(`${field} is already in use by another account`);
      error.statusCode = 400;
      throw error;
    }
  }

  const updatedUser = await User.findByIdAndUpdate(userId, updateData, {
    new: true,
    runValidators: true,
  }).select('-password');

  if (!updatedUser) {
    const error = new Error('User not found');
    error.statusCode = 404;
    throw error;
  }

  return updatedUser;
};

export const changePasswordService = async (userId, { currentPassword, newPassword }) => {
  const user = await User.findById(userId);

  if (!user) {
    const error = new Error('User not found');
    error.statusCode = 404;
    throw error;
  }

  const isMatch = await user.comparePassword(currentPassword);
  if (!isMatch) {
    const error = new Error('Incorrect current password');
    error.statusCode = 400;
    throw error;
  }

  // Setting new password triggers the Mongoose pre-save hashing hook
  user.password = newPassword;
  await user.save();

  return { message: 'Password updated successfully' };
};
