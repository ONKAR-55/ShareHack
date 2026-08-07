import { createToolSchema, updateToolSchema } from '../validations/tool.validation.js';
import * as toolService from '../services/tool.service.js';

export const getTools = async (req, res, next) => {
  try {
    const tools = await toolService.getAllTools(req.query);
    return res.status(200).json(tools);
  } catch (error) {
    next(error);
  }
};

export const getToolBySlug = async (req, res, next) => {
  try {
    const tool = await toolService.getToolBySlug(req.params.slug);
    return res.status(200).json(tool);
  } catch (error) {
    if (error.statusCode) {
      return res.status(error.statusCode).json({ message: error.message });
    }
    next(error);
  }
};

export const createTool = async (req, res, next) => {
  try {
    const validatedData = createToolSchema.parse(req.body);
    
    // Optional raw fields
    if (req.body.commands) validatedData.commands = req.body.commands;
    if (req.body.installation) validatedData.installation = req.body.installation;
    if (req.body.commonErrors) validatedData.commonErrors = req.body.commonErrors;
    if (req.body.prerequisites) validatedData.prerequisites = req.body.prerequisites;
    if (req.body.commonUseCases) validatedData.commonUseCases = req.body.commonUseCases;
    if (req.body.workflowPosition) validatedData.workflowPosition = req.body.workflowPosition;
    if (req.body.expectedOutputs) validatedData.expectedOutputs = req.body.expectedOutputs;

    const tool = await toolService.createTool(validatedData, req.user);
    console.log(tool);
    return res.status(201).json(tool);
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

export const updateTool = async (req, res, next) => {
  try {
    const validatedData = updateToolSchema.parse(req.body);
    
    // Optional raw fields
    if (req.body.commands) validatedData.commands = req.body.commands;
    if (req.body.installation) validatedData.installation = req.body.installation;
    if (req.body.commonErrors) validatedData.commonErrors = req.body.commonErrors;
    if (req.body.prerequisites) validatedData.prerequisites = req.body.prerequisites;
    if (req.body.commonUseCases) validatedData.commonUseCases = req.body.commonUseCases;
    if (req.body.workflowPosition) validatedData.workflowPosition = req.body.workflowPosition;
    if (req.body.expectedOutputs) validatedData.expectedOutputs = req.body.expectedOutputs;

    const tool = await toolService.updateTool(req.params.id, validatedData, req.user);
    return res.status(200).json(tool);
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

export const deleteTool = async (req, res, next) => {
  try {
    const result = await toolService.deleteTool(req.params.id, req.user);
    return res.status(200).json(result);
  } catch (error) {
    if (error.statusCode) {
      return res.status(error.statusCode).json({ message: error.message });
    }
    next(error);
  }
};
