import User from '../models/user.js';
import Tool from '../models/tool.js';
import Playbook from '../models/playbook.js';
import Strategy from '../models/strategy.js';

// --- USER MANAGEMENT ---

export const getUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.status(200).json(users);
  } catch (error) {
    next(error);
  }
};

export const updateUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { role, isActive, username } = req.body;

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (role) user.role = role;
    if (typeof isActive === 'boolean') user.isActive = isActive;
    if (username) user.username = username;
     
    await user.save();
    res.status(200).json({ message: 'User updated successfully', user: { _id: user._id, username: user.username, role: user.role, isActive: user.isActive } });
  } catch (error) {
    next(error);
  }
};

export const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json({ message: 'User deleted successfully' });
  } catch (error) {
    next(error);
  }
};


// --- CONTENT MODERATION ---

export const getPendingContent = async (req, res, next) => {
  try {
    const [tools, strategies] = await Promise.all([
      Tool.find({ status: 'Pending' }).populate('createdBy', 'username').lean(),
      Strategy.find({ status: 'Pending' }).populate('createdBy', 'username').lean(),
    ]);

    res.status(200).json({ tools, strategies });
  } catch (error) {
    next(error);
  }
};

export const updateContentStatus = async (req, res, next) => {
  try {
    const { type, id } = req.params;
    const { status } = req.body; // 'Approved', 'Rejected', etc.

    if (!['Approved', 'Rejected', 'Published'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    let resource;
    if (type === 'tools') {
      resource = await Tool.findByIdAndUpdate(id, { status }, { new: true });
    } else if (type === 'strategies') {
      // For Strategy, 'Published' or 'Rejected' might be used
      const strategyStatus = status === 'Approved' ? 'Published' : status;
      resource = await Strategy.findByIdAndUpdate(id, { status: strategyStatus }, { new: true });
    } else {
      return res.status(400).json({ message: 'Invalid content type' });
    }

    if (!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }

    res.status(200).json({ message: `Status updated to ${status}`, resource });
  } catch (error) {
    next(error);
  }
};


// --- DASHBOARD STATS ---

export const getDashboardStats = async (req, res, next) => {
  try {
    const [
      totalUsers,
      totalTools,
      totalPlaybooks,
      totalStrategies,
      pendingTools,
      pendingStrategies
    ] = await Promise.all([
      User.countDocuments(),
      Tool.countDocuments(),
      Playbook.countDocuments(),
      Strategy.countDocuments(),
      Tool.countDocuments({ status: 'Pending' }),
      Strategy.countDocuments({ status: 'Pending' })
    ]);

    res.status(200).json({
      users: totalUsers,
      tools: {
        total: totalTools,
        pending: pendingTools
      },
      playbooks: {
        total: totalPlaybooks
      },
      strategies: {
        total: totalStrategies,
        pending: pendingStrategies
      }
    });
  } catch (error) {
    next(error);
  }
};
