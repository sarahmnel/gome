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

// Skill tags — soft dreamy tones matching the sky gradients
const skillColors = [
  { bg: '#E8E0F0', text: '#7A6A9A' },  // lavender mist
  { bg: '#E0E8F0', text: '#6A7A9A' },  // cool mist
  { bg: '#E0ECE8', text: '#6A8A7A' },  // sage mist
  { bg: '#E8E0E8', text: '#8A6A8A' },  // purple mist
  { bg: '#E0E5F0', text: '#6A75A0' },  // sky mist
];

export const SKILL_TAG_COLORS = {};
SKILL_TAGS.forEach((tag, i) => {
  SKILL_TAG_COLORS[tag] = skillColors[i % skillColors.length];
});

// Feeling tags — warm golden/rose tones matching the sky gradients
const feelingColors = [
  { bg: '#F0E0E0', text: '#A07070' },  // blush
  { bg: '#F0E8DC', text: '#A08868' },  // honey
  { bg: '#F0E0E8', text: '#A07088' },  // rose
  { bg: '#F0ECDC', text: '#9A8A60' },  // gold
  { bg: '#F0E4E0', text: '#A07868' },  // peach
];

export const FEELING_TAG_COLORS = {};
FEELING_TAGS.forEach((tag, i) => {
  FEELING_TAG_COLORS[tag] = feelingColors[i % feelingColors.length];
});

export const DEFAULT_SKILL_COLOR = { bg: '#E4E0EC', text: '#7A7090' };
export const DEFAULT_FEELING_COLOR = { bg: '#F0E4E0', text: '#A07868' };

export function getTagColor(tag, type) {
  if (type === 'skill') return SKILL_TAG_COLORS[tag] || DEFAULT_SKILL_COLOR;
  if (type === 'feeling') return FEELING_TAG_COLORS[tag] || DEFAULT_FEELING_COLOR;
  return DEFAULT_SKILL_COLOR;
}

export function formatTagLabel(tag) {
  return tag.split('-').join(' ');
}
