import { createPlaybookSchema, updatePlaybookSchema } from '../validations/playbook.validation.js';
import * as playbookService from '../services/playbook.service.js';

export const getPlaybooks = async (req, res, next) => {
  try {
    const playbooks = await playbookService.getAllPlaybooks(req.query);
    return res.status(200).json(playbooks);
  } catch (error) {
    next(error);
  }
};

export const getPlaybookBySlug = async (req, res, next) => {
  try {
    const playbook = await playbookService.getPlaybookBySlug(req.params.slug);
    return res.status(200).json(playbook);
  } catch (error) {
    if (error.statusCode) {
      return res.status(error.statusCode).json({ message: error.message });
    }
    next(error);
  }
};

export const createPlaybook = async (req, res, next) => {
  try {
    const validatedData = createPlaybookSchema.parse(req.body);
    
    // Optional raw fields not deeply validated yet
    if (req.body.steps) validatedData.steps = req.body.steps;
    if (req.body.recommendedTools) validatedData.recommendedTools = req.body.recommendedTools;
    if (req.body.prerequisites) validatedData.prerequisites = req.body.prerequisites;

    const playbook = await playbookService.createPlaybook(validatedData, req.user);
    return res.status(201).json(playbook);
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

export const updatePlaybook = async (req, res, next) => {
  try {
    const validatedData = updatePlaybookSchema.parse(req.body);
    
    // Optional raw fields
    if (req.body.steps) validatedData.steps = req.body.steps;
    if (req.body.recommendedTools) validatedData.recommendedTools = req.body.recommendedTools;
    if (req.body.prerequisites) validatedData.prerequisites = req.body.prerequisites;

    const playbook = await playbookService.updatePlaybook(req.params.id, validatedData, req.user);
    return res.status(200).json(playbook);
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

export const deletePlaybook = async (req, res, next) => {
  try {
    const result = await playbookService.deletePlaybook(req.params.id, req.user);
    return res.status(200).json(result);
  } catch (error) {
    if (error.statusCode) {
      return res.status(error.statusCode).json({ message: error.message });
    }
    next(error);
  }
};
