import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync } from 'fs'
import { resolve } from 'path'

function loadAllEnv() {
  try {
    const envFile = readFileSync(resolve(process.cwd(), '.env.local'), 'utf-8');
    const vars = {};
    for (const line of envFile.split('\n')) {
      const [key, ...rest] = line.split('=');
      if (key && rest.length) vars[key.trim()] = rest.join('=').trim();
    }
    return vars;
  } catch { return {}; }
}

export default defineConfig(() => {
  const env = loadAllEnv();

  return {
    plugins: [
      react(),
      {
        name: 'api-middleware',
        configureServer(server) {
          server.middlewares.use(async (req, res, next) => {
            if (req.url !== '/api/tag-kudo' || req.method !== 'POST') return next();

            let body = '';
            for await (const chunk of req) body += chunk;
            const data = JSON.parse(body);

            const apiKey = env.ANTHROPIC_API_KEY;
            if (!apiKey) {
              res.statusCode = 500;
              res.end(JSON.stringify({ error: 'ANTHROPIC_API_KEY not set in .env.local' }));
              return;
            }

            try {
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

              const prompt = `You are tagging a personal moment for a journal app called Gome. Entries can be professional wins, personal joys, funny moments, sweet things someone said, or anything the person wants to remember. Tag accordingly — not everything is a work achievement.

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
${data.text}`;

              const response = await fetch('https://api.anthropic.com/v1/messages', {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  'x-api-key': apiKey,
                  'anthropic-version': '2023-06-01',
                },
                body: JSON.stringify({
                  model: 'claude-sonnet-4-20250514',
                  max_tokens: 256,
                  messages: [{ role: 'user', content: prompt }],
                }),
              });

              const result = await response.json();
              if (result.error) {
                res.statusCode = 500;
                res.end(JSON.stringify({ error: result.error.message }));
                return;
              }

              const text = result.content[0].text;
              const jsonMatch = text.match(/\{[\s\S]*\}/);
              const parsed = jsonMatch ? JSON.parse(jsonMatch[0]) : { skillTags: [], feelingTags: [] };

              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify(parsed));
            } catch (err) {
              console.error('Tag API error:', err);
              res.statusCode = 500;
              res.end(JSON.stringify({ error: err.message }));
            }
          });
        },
      },
    ],
  };
});
