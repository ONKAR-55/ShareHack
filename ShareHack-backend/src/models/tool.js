import mongoose from "mongoose";

// Sub-schema for platform-specific installation instructions
const platformSchema = new mongoose.Schema(
  {
    title: { type: String, default: '' },
    steps: [{ type: String }],
    verificationCommand: { type: String, default: '' },
  },
  { _id: false }
);

// Sub-schema for installation instructions across OS
const installationSchema = new mongoose.Schema(
  {
    linux: { type: platformSchema, default: () => ({}) },
    windows: { type: platformSchema, default: () => ({}) },
    macOS: { type: platformSchema, default: () => ({}) },
  },
  { _id: false }
);

// Sub-schema for tool commands
const commandSchema = new mongoose.Schema({
  title: { type: String, required: [true, 'Command title is required'] },
  command: [{ type: String, required: [true, 'Command execution string is required'] }],
  description: { type: String, default: '' },
  example: { type: String, default: '' },
  expectedOutput: { type: String, default: '' },
});

// Sub-schema for common errors and troubleshooting
const errorSchema = new mongoose.Schema({
  error: { type: String, required: [true, 'Error title is required'] },
  cause: { type: String, default: '' },
  solution: { type: String, default: '' },
});

// Sub-schema for statistics / lightweight analytics
const statisticsSchema = new mongoose.Schema(
  {
    views: { type: Number, default: 0 },
    bookmarks: { type: Number, default: 0 },
    likes: { type: Number, default: 0 },
  },
  { _id: false }
);

// Main Tool Schema
const toolSchema = new mongoose.Schema(
  {
    // Basic Information
    name: {
      type: String,
      required: [true, 'Tool name is required'],
      unique: true,
      trim: true,
    },
    slug: {
      type: String,
      required: [true, 'Tool slug is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    shortDescription: {
      type: String,
      required: [true, 'Short description is required'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: {
        values: ['Information Gathering', 'Enumeration', 'Web Testing'],
        message: '{VALUE} is not a valid category',
      },
    },
    tags: [{ type: String, trim: true }],

    // Official Information
    officialWebsite: { type: String, default: '' },
    githubRepository: { type: String, default: '' },
    documentation: { type: String, default: '' },

    // Installation
    installation: {
      type: installationSchema,
      default: () => ({}),
    },

    // Prerequisites
    prerequisites: [{ type: String, trim: true }],

    // Commands (Minimum one command required)
    commands: {
      type: [commandSchema],
      validate: [
        (val) => Array.isArray(val) && val.length > 0,
        'At least one command is required',
      ],
    },

    // Common Use Cases & Workflow
    commonUseCases: [{ type: String, trim: true }],
    workflowPosition: [{ type: String, trim: true }],
    expectedOutputs: [{ type: String, trim: true }],

    // Common Errors
    commonErrors: [errorSchema],

    // Community Information
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'createdBy reference is required'],
    },
    isOfficial: {
      type: Boolean,
      default: false,
    },
    status: {
      type: String,
      enum: ['Pending', 'Approved', 'Rejected'],
      default: 'Pending',
    },

    // Statistics
    statistics: {
      type: statisticsSchema,
      default: () => ({}),
    },
  },
  {
    timestamps: true,
  }
);

// Helper middleware to automatically generate slug from name if not provided
toolSchema.pre('validate', function () {
  if (this.name && !this.slug) {
    this.slug = this.name
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
});

const Tool = mongoose.model('Tool', toolSchema);

export default Tool;
