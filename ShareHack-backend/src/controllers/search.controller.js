import Tool from '../models/tool.js';
import Playbook from '../models/playbook.js';

export const globalSearch = async (req, res, next) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res.status(400).json({ message: 'Search query (q) is required' });
    }

    // Create a case-insensitive regex for the search term
    const regex = new RegExp(q, 'i');

    // Run searches in parallel
    const [tools, playbooks] = await Promise.all([
      Tool.find({
        $or: [
          { name: regex },
          { shortDescription: regex },
          { tags: regex },
        ],
      })
        .select('name slug shortDescription category status isOfficial tags')
        .limit(20)
        .lean(),

      Playbook.find({
        $or: [
          { title: regex },
          { shortDescription: regex },
          { tags: regex },
        ],
      })
        .select('title slug shortDescription category status isOfficial tags')
        .limit(20)
        .lean(),
    ]);

    res.status(200).json({
      query: q,
      results: {
        tools,
        playbooks,
      },
    });
  } catch (error) {
    next(error);
  }
};
