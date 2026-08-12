import { z } from 'zod';
import { CATEGORIES } from '../utils/constant.js';

const toolCategories = [...CATEGORIES, "Other"];

export const createToolSchema = z.object({
  name: z.string({ required_error: 'Tool name is required' }).trim().min(2, 'Name must be at least 2 characters'),
  slug: z.string().trim().optional(),
  shortDescription: z.string({ required_error: 'Short description is required' }).trim().min(10, 'Description must be at least 10 characters'),
  category: z.enum(toolCategories, {errorMap: () => ({ message: 'Invalid category' }),}),
  status: z.enum(['Pending', 'Approved', 'Rejected']).default('Pending'),
  tags: z.array(z.string().trim()).optional(),
  officialWebsite: z.string().url('Invalid URL').optional().or(z.literal('')),
  githubRepository: z.string().url('Invalid URL').optional().or(z.literal('')),
  documentation: z.string().url('Invalid URL').optional().or(z.literal('')),
  commands: z.array(z.any()).min(1, 'At least one command is required'),
  commonErrors: z.array(z.any()).optional(),
  prerequisites: z.array(z.string()).optional(),
  expectedOutputs: z.array(z.string()).optional(),
  commonUseCases: z.array(z.string()).optional(),
  workflowPosition: z.array(z.string()).optional(),
  installation: z.any().optional(),
});

export const updateToolSchema = createToolSchema.partial();
