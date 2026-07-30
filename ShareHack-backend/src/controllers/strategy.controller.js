import { createStrategySchema, updateStrategySchema } from '../validations/strategy.validation.js';
import * as strategyService from '../services/strategy.service.js';

export const getStrategies = async (req, res, next) => {
  try {
    // Optionally pass user if req.user is set (would need optional auth middleware for public route)
    // For now we assume this route is public but we can parse token manually or use a soft-protect
    // Let's assume req.user is populated if token is present, otherwise null
    const strategies = await strategyService.getAllStrategies(req.query, req.user);
    return res.status(200).json(strategies);
  } catch (error) {
    next(error);
  }
};

export const getStrategyBySlug = async (req, res, next) => {
  try {
    const strategy = await strategyService.getStrategyBySlug(req.params.slug, req.user);
    return res.status(200).json(strategy);
  } catch (error) {
    if (error.statusCode) {
      return res.status(error.statusCode).json({ message: error.message });
    }
    next(error);
  }
};

export const createStrategy = async (req, res, next) => {
  try {
    const validatedData = createStrategySchema.parse(req.body);
    
    // Optional raw fields
    if (req.body.steps) validatedData.steps = req.body.steps;

    const strategy = await strategyService.createStrategy(validatedData, req.user);
    return res.status(201).json(strategy);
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

export const updateStrategy = async (req, res, next) => {
  try {
    const validatedData = updateStrategySchema.parse(req.body);
    
    if (req.body.steps) validatedData.steps = req.body.steps;

    const strategy = await strategyService.updateStrategy(req.params.id, validatedData, req.user);
    return res.status(200).json(strategy);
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

export const deleteStrategy = async (req, res, next) => {
  try {
    const result = await strategyService.deleteStrategy(req.params.id, req.user);
    return res.status(200).json(result);
  } catch (error) {
    if (error.statusCode) {
      return res.status(error.statusCode).json({ message: error.message });
    }
    next(error);
  }
};
