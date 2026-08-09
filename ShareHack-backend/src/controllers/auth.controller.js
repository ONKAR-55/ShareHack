import {
  registerSchema,
  loginSchema,
  updateProfileSchema,
  changePasswordSchema,
} from '../validations/auth.validation.js';
import * as authService from '../services/auth.service.js';

export const register = async (req, res, next) => {
  try {
    const validatedData = registerSchema.parse(req.body);
    const result = await authService.registerService(validatedData);

    return res.status(201).json({
      message: 'User registered successfully',
      ...result,
    });
  } catch (error) {
    if (error.name === 'ZodError') {
      const message = error.issues.map((e) => e.message).join(', ');
      return res.status(400).json({ message });
    }
    if (error.statusCode) {
      return res.status(error.statusCode).json({ message: error.message });
    }
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const validatedData = loginSchema.parse(req.body);
    const result = await authService.loginService(validatedData);

    return res.status(200).json({
      message: 'Login successful',
      ...result,
    });
  } catch (error) {
    if (error.name === 'ZodError') {
      const message = error.issues.map((e) => e.message).join(', ');
      return res.status(400).json({ message });
    }
    if (error.statusCode) {
      return res.status(error.statusCode).json({ message: error.message });
    }
    next(error);
  }
};

export const getMe = async (req, res, next) => {
  try {
    const user = await authService.getProfileService(req.user._id);
    return res.status(200).json(user);
  } catch (error) {
    if (error.statusCode) {
      return res.status(error.statusCode).json({ message: error.message });
    }
    next(error);
  }
};

export const updateProfile = async (req, res, next) => {
  try {
    const validatedData = updateProfileSchema.parse(req.body);
    const updatedUser = await authService.updateProfileService(req.user._id, validatedData);

    return res.status(200).json({
      message: 'Profile updated successfully',
      user: updatedUser,
    });
  } catch (error) {
    if (error.name === 'ZodError') {
      const message = error.issues.map((e) => e.message).join(', ');
      return res.status(400).json({ message });
    }
    if (error.statusCode) {
      return res.status(error.statusCode).json({ message: error.message });
    }
    next(error);
  }
};

export const changePassword = async (req, res, next) => {
  try {
    const validatedData = changePasswordSchema.parse(req.body);
    const result = await authService.changePasswordService(req.user._id, validatedData);

    return res.status(200).json(result);
  } catch (error) {
    if (error.name === 'ZodError') {
      const message = error.issues.map((e) => e.message).join(', ');
      return res.status(400).json({ message });
    }
    if (error.statusCode) {
      return res.status(error.statusCode).json({ message: error.message });
    }
    next(error);
  }
};

export const deleteAccount = async (req, res, next) => {
  try {
    const result = await authService.deleteAccountService(req.user._id);
    return res.status(200).json(result);
  } catch (error) {
    if (error.statusCode) {
      return res.status(error.statusCode).json({ message: error.message });
    }
    next(error);
  }
};
