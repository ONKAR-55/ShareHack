import Tool from '../models/tool.js';
import Playbook from '../models/playbook.js';
import Strategy from '../models/strategy.js';

export const globalSearch = async (req, res, next) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res.status(400).json({ message: 'Search query (q) is required' });
    }

    // Create a case-insensitive regex for the search term
    const regex = new RegExp(q, 'i');

    // Run searches in parallel
    const [tools, playbooks, strategies] = await Promise.all([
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

      Strategy.find({
        $or: [
          { title: regex },
          { shortDescription: regex },
          { tags: regex },
        ],
        visibility: 'Public', // Only return public strategies in global search
      })
        .select('title slug shortDescription category visibility tags')
        .limit(20)
        .lean(),
    ]);

    res.status(200).json({
      query: q,
      results: {
        tools,
        playbooks,
        strategies,
      },
    });
  } catch (error) {
    next(error);
  }
};
