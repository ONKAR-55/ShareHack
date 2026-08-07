import mongoose from 'mongoose';

// Sub-schema for statistics / lightweight analytics
const playbookStatisticsSchema = new mongoose.Schema(
  {
    views: { type: Number, default: 0 },
    bookmarks: { type: Number, default: 0 },
    completions: { type: Number, default: 0 },
  },
  { _id: false }
);

// Sub-schema for playbook steps
const stepSchema = new mongoose.Schema({
  stepNumber: { type: Number, required: [true, 'Step number is required'] },
  title: { type: String, required: [true, 'Step title is required'], trim: true },
  description: [{ type: String, trim: true }],
  expectedOutput: [{ type: String, trim: true }],
  recommendedTools: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Tool',
    },
  ],
  customTools: [{ type: String, trim: true }],
});

// Main Playbook Schema
const playbookSchema = new mongoose.Schema(
  {
    // Basic Information
    title: {
      type: String,
      required: [true, 'Playbook title is required'],
      unique: true,
      trim: true,
    },
    slug: {
      type: String,
      required: [true, 'Playbook slug is required'],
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
    estimatedTime: {
      type: String,
      default: '',
      trim: true,
    },
    prerequisites: [{ type: String, trim: true }],

    // Relationships (Top-level recommended tools for the entire playbook)
    recommendedTools: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Tool',
      },
    ],
    customTools: [{ type: String, trim: true }],

    // Playbook Steps (Minimum one step required)
    steps: {
      type: [stepSchema],
      validate: [
        (val) => Array.isArray(val) && val.length > 0,
        'At least one step is required for the playbook',
      ],
    },

    // Community Information
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'createdBy reference is required'],
    },
    isOfficial: {
      type: Boolean,
      default: true,
    },
    status: {
      type: String,
      enum: ['Draft', 'Published', 'Archived'],
      default: 'Published',
    },

    // Statistics
    statistics: {
      type: playbookStatisticsSchema,
      default: () => ({}),
    },
  },
  {
    timestamps: true,
  }
);

// Helper middleware to automatically generate slug from title if not provided
playbookSchema.pre('validate', function () {
  if (this.title && !this.slug) {
    this.slug = this.title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
});

const Playbook = mongoose.model('Playbook', playbookSchema);

export default Playbook;
