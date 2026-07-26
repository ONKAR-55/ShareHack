import mongoose from 'mongoose';

// Sub-schema for statistics / lightweight analytics
const strategyStatisticsSchema = new mongoose.Schema(
  {
    views: { type: Number, default: 0 },
    clones: { type: Number, default: 0 },
    likes: { type: Number, default: 0 },
  },
  { _id: false }
);

// Sub-schema for strategy workflow steps
const strategyStepSchema = new mongoose.Schema({
  stepNumber: { type: Number },
  title: { type: String, required: [true, 'Step title is required'], trim: true },
  instructions: { type: String, default: '', trim: true }, // Explanation of how to use tool at this step
  expectedOutput: [{ type: String, trim: true }],
  tools: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Tool',
    },
  ],
});

// Main Strategy Schema
const strategySchema = new mongoose.Schema(
  {
    // Basic Information
    title: {
      type: String,
      required: [true, 'Strategy title is required'],
      trim: true,
    },
    slug: {
      type: String,
      required: [true, 'Strategy slug is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    shortDescription: {
      type: String,
      required: [true, 'Short description is required'],
      trim: true,
    },
    description: {
      type: String,
      default: '',
      trim: true, // Supports Markdown
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: {
        values: [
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
        ],
        message: '{VALUE} is not a valid category',
      },
    },

    // Visibility & Access
    visibility: {
      type: String,
      enum: ['Private', 'Public'],
      default: 'Private',
    },
    toolsVisibility: {
      type: String,
      enum: ['Private', 'Public'],
      default: 'Private',
    },

    // Top-level workflow instructions and expected outputs
    instructions: {
      type: String,
      default: '',
      trim: true, // Supports Markdown
    },
    expectedOutput: [{ type: String, trim: true }],

    // Workflow Steps (Minimum one step required per validation rules)
    steps: {
      type: [strategyStepSchema],
      validate: [
        (val) => Array.isArray(val) && val.length > 0,
        'At least one step is required for the strategy',
      ],
    },

    // Community Information
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'createdBy reference is required'],
    },
    status: {
      type: String,
      enum: ['Draft', 'Pending', 'Published', 'Rejected'],
      default: 'Draft',
    },

    // Statistics
    statistics: {
      type: strategyStatisticsSchema,
      default: () => ({}),
    },
  },
  {
    timestamps: true,
  }
);

// Helper middleware to automatically generate slug from title if not provided
strategySchema.pre('validate', function () {
  if (this.title && !this.slug) {
    this.slug = this.title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
});

const Strategy = mongoose.model('Strategy', strategySchema);

export default Strategy;
