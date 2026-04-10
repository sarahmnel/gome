import Anthropic from '@anthropic-ai/sdk';

const SKILL_TAGS = [
  'speed', 'urgency', 'follow-through', 'organization', 'multitasking',
  'attention-to-detail', 'time-management', 'efficiency',
  'communication', 'relationship-building', 'empathy', 'influence',
  'negotiation', 'collaboration', 'mentoring', 'active-listening',
  'business-acumen', 'strategic-thinking', 'problem-solving',
  'decision-making', 'prioritization', 'resourcefulness',
  'leadership', 'initiative', 'accountability', 'ownership',
  'delegation', 'conflict-resolution',
  'sourcing', 'closing', 'candidate-experience', 'client-management',
  'pipeline-management', 'market-knowledge', 'talent-assessment',
  'creativity', 'adaptability', 'persistence', 'learning-agility',
  'resilience-under-pressure', 'grace-under-fire',
  'parenting-win', 'quality-time', 'self-care', 'humor',
  'kindness', 'patience', 'vulnerability', 'presence',
  'adventure', 'spontaneity', 'connection', 'boundary-setting',
];

const FEELING_TAGS = [
  'confidence', 'empowerment', 'determination', 'courage', 'badass',
  'joy', 'excitement', 'pride', 'satisfaction', 'gratitude',
  'calm', 'relief', 'peace', 'clarity', 'groundedness',
  'resilience', 'hope', 'inspiration', 'momentum', 'flow',
  'belonging', 'trust', 'appreciation', 'fulfillment', 'purpose',
];

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { text } = req.body;
  if (!text) {
    return res.status(400).json({ error: 'Missing text' });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'ANTHROPIC_API_KEY not configured' });
  }

  try {
    const client = new Anthropic({ apiKey });

    const message = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 256,
      messages: [
        {
          role: 'user',
          content: `You are tagging a personal moment for a journal app called Gome. Entries can be professional wins, personal joys, funny moments, sweet things someone said, or anything the person wants to remember. Tag accordingly — not everything is a work achievement.

THEME tags (pick 2-5 that genuinely apply — skip any that feel forced):
${SKILL_TAGS.join(', ')}

FEELING tags (pick 1-3 that the person was likely feeling):
${FEELING_TAGS.join(', ')}

You may add ONE new tag per category if nothing fits (lowercase, kebab-case).

CATEGORY (pick exactly one): win, funny-moment, sweet-moment, proud-moment, story, quote, gratitude, realization, milestone

PEOPLE: Extract any names of people mentioned (first names only). Empty array if none.

Return ONLY valid JSON, no markdown:
{"skillTags": ["tag1", "tag2"], "feelingTags": ["tag1"], "category": "win", "people": ["Triston"]}

The win:
${text}`,
        },
      ],
    });

    const responseText = message.content[0].text;
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    const parsed = jsonMatch ? JSON.parse(jsonMatch[0]) : { skillTags: [], feelingTags: [] };

    return res.status(200).json(parsed);
  } catch (err) {
    console.error('Tag API error:', err);
    return res.status(500).json({ error: err.message });
  }
}
