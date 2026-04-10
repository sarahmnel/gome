export const SKILL_TAGS = [
  // Execution
  'speed', 'urgency', 'follow-through', 'organization', 'multitasking',
  'attention-to-detail', 'time-management', 'efficiency',
  // People
  'communication', 'relationship-building', 'empathy', 'influence',
  'negotiation', 'collaboration', 'mentoring', 'active-listening',
  // Strategy
  'business-acumen', 'strategic-thinking', 'problem-solving',
  'decision-making', 'prioritization', 'resourcefulness',
  // Leadership
  'leadership', 'initiative', 'accountability', 'ownership',
  'delegation', 'conflict-resolution',
  // Recruiting-specific
  'sourcing', 'closing', 'candidate-experience', 'client-management',
  'pipeline-management', 'market-knowledge', 'talent-assessment',
  // Growth
  'creativity', 'adaptability', 'persistence', 'learning-agility',
  'resilience-under-pressure', 'grace-under-fire',
  // Life & personal
  'parenting-win', 'quality-time', 'self-care', 'humor',
  'kindness', 'patience', 'vulnerability', 'presence',
  'adventure', 'spontaneity', 'connection', 'boundary-setting',
];

export const FEELING_TAGS = [
  // Power
  'confidence', 'empowerment', 'determination', 'courage', 'badass',
  // Joy
  'joy', 'excitement', 'pride', 'satisfaction', 'gratitude',
  // Calm
  'calm', 'relief', 'peace', 'clarity', 'groundedness',
  // Growth
  'resilience', 'hope', 'inspiration', 'momentum', 'flow',
  // Connection
  'belonging', 'trust', 'appreciation', 'fulfillment', 'purpose',
];

// Skill tags — cool misty tones
export const SKILL_TAG_COLORS = {};
const skillColorCycle = [
  { bg: 'var(--sky-light)', text: 'var(--sky)' },
  { bg: 'var(--lavender-light)', text: 'var(--lavender)' },
  { bg: 'var(--sage-light)', text: 'var(--sage)' },
  { bg: 'var(--mist-light)', text: 'var(--mist)' },
  { bg: 'var(--cloud-purple-light)', text: 'var(--cloud-purple)' },
];
SKILL_TAGS.forEach((tag, i) => {
  SKILL_TAG_COLORS[tag] = skillColorCycle[i % skillColorCycle.length];
});

// Feeling tags — warm golden/rose tones
export const FEELING_TAG_COLORS = {};
const feelingColorCycle = [
  { bg: 'var(--rose-light)', text: 'var(--rose)' },
  { bg: 'var(--honey-light)', text: 'var(--honey)' },
  { bg: 'var(--peach-light)', text: 'var(--peach)' },
  { bg: 'var(--cloud-gold-light)', text: 'var(--cloud-gold)' },
  { bg: 'var(--cloud-pink-light)', text: 'var(--cloud-pink)' },
];
FEELING_TAGS.forEach((tag, i) => {
  FEELING_TAG_COLORS[tag] = feelingColorCycle[i % feelingColorCycle.length];
});

export const DEFAULT_SKILL_COLOR = { bg: 'var(--mist-light)', text: 'var(--mist)' };
export const DEFAULT_FEELING_COLOR = { bg: 'var(--blush-light)', text: 'var(--blush)' };

export function getTagColor(tag, type) {
  if (type === 'skill') return SKILL_TAG_COLORS[tag] || DEFAULT_SKILL_COLOR;
  if (type === 'feeling') return FEELING_TAG_COLORS[tag] || DEFAULT_FEELING_COLOR;
  return DEFAULT_SKILL_COLOR;
}

export function formatTagLabel(tag) {
  return tag.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}
