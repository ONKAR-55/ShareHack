import { z } from 'zod';

const playbookCategories = [
  'Web Application',
  'API Testing',
  'Bug Bounty',
  'Network Pentesting',
  'Active Directory',
  'Mobile Security',
  'Cloud Security',
  'OSINT',
  'Wireless Security',
  'Custom',
];



export const createPlaybookSchema = z.object({
  title: z.string({ required_error: 'Playbook title is required' }).trim().min(2, 'Title must be at least 2 characters'),
  slug: z.string().trim().optional(),
  shortDescription: z.string({ required_error: 'Short description is required' }).trim().min(10, 'Description must be at least 10 characters'),
  description: z.string().optional(),
  category: z.enum(playbookCategories, {
    errorMap: () => ({ message: 'Invalid category' }),
  }),
  estimatedTime: z.string().optional(),
  tags: z.array(z.string().trim()).optional(),
  recommendedTools: z.array(z.string()).optional(),
  customTools: z.array(z.string().trim()).optional(),
  steps: z.array(z.any()).optional(),
});

export const updatePlaybookSchema = createPlaybookSchema.partial();
