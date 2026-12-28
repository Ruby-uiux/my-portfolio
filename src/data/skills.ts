/**
 * Modular Skill Sanctum Registry.
 * Swap titles, descriptions, skills, colors, or world X positions here
 * to customize the interactive stations inside the 16-bit Canvas diorama.
 */

export type SkillStationId = 'frontend' | 'backend' | 'ai' | 'canvas' | 'tooling';

export interface SkillStationConfig {
  id: SkillStationId;
  label: string;
  shortLabel: string;
  zoneTitle: string;
  tagline: string;
  levelLabel: string;
  accentColor: string;
  glowColor: string;
  worldX: number;
  summary: string;
  animationHint: string;
  skills: string[];
  evidenceTitle: string;
  evidenceText: string;
  /** Optional custom sprite sheet URL if you swap out procedural sprites later */
  customSpriteUrl?: string;
}

export const WORLD_CONFIG = {
  virtualWidth: 480,
  virtualHeight: 270,
  worldWidth: 680,
  floorTopY: 186,
  floorBottomY: 228,
  defaultPlayerY: 208,
  playerSpeed: 88,
  interactDistance: 46,
} as const;

export const SKILL_STATIONS: SkillStationConfig[] = [
  {
    id: 'frontend',
    label: 'Frontend / UI',
    shortLabel: 'UI & WEB',
    zoneTitle: 'Drafting Viewport Shrine',
    tagline: 'Semantic layouts, crisp interfaces & React builds',
    levelLabel: 'Core Practice · Hands-On',
    accentColor: '#e6a96c',
    glowColor: 'rgba(230, 169, 108, 0.34)',
    worldX: 112,
    summary:
      'Translating user needs into structured, responsive web interfaces that feel effortless to navigate and visually cohesive.',
    animationHint: 'Animated drafting cursor & glowing viewport frame',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Responsive UI', 'User-Facing Flows'],
    evidenceTitle: 'Web Development Projects (2 Builds)',
    evidenceText:
      'Contributed directly to site structure, user-facing interfaces, and core frontend implementation across two hands-on web projects.',
  },
  {
    id: 'backend',
    label: 'Backend / APIs',
    shortLabel: 'BACKEND',
    zoneTitle: 'Clockwork Logic Shrine',
    tagline: 'Structured code, Java fundamentals & data thinking',
    levelLabel: 'Working Foundations',
    accentColor: '#5fa8ab',
    glowColor: 'rgba(95, 168, 171, 0.34)',
    worldX: 232,
    summary:
      'Building dependable application logic and database fundamentals behind the scenes so every interface sits on clean, organized data.',
    animationHint: 'Spinning gear nodes & glowing packet pulses',
    skills: ['Java', 'Backend Development', 'Database Fundamentals', 'Data Modeling', 'Structured Logic'],
    evidenceTitle: 'UFE UI/UX Engineering Curriculum',
    evidenceText:
      'Practical foundation in backend logic and database concepts supporting full-flow understanding from screen interactions to stored records.',
  },
  {
    id: 'ai',
    label: 'AI Enthusiast',
    shortLabel: 'AI LAB',
    zoneTitle: 'AI Workflow Shrine',
    tagline: 'Learning practical AI with Google to make tasks easier',
    levelLabel: 'AI Enthusiast · Google Program',
    accentColor: '#d9848f',
    glowColor: 'rgba(217, 132, 143, 0.34)',
    worldX: 352,
    summary:
      'Currently learning practical AI skills in a Google program focused on how to make everyday tasks, studying, and design workflows simpler and faster with AI.',
    animationHint: 'Pulsing neural sparks & mini terminal readout',
    skills: [
      'AI Enthusiast',
      'Google AI Program (In Progress)',
      'Making Everyday Tasks Easier with AI',
      'AI-Assisted Workflows & Prototyping',
      'Digital Product Design',
      'Whiteboarding & Idea Mapping',
    ],
    evidenceTitle: 'Google AI Program & Product Design',
    evidenceText:
      'Actively building hands-on AI habits through a Google program to simplify real-world work, paired with 4–5 digital product design concepts.',
  },
  {
    id: 'canvas',
    label: 'Game / Canvas',
    shortLabel: 'CANVAS',
    zoneTitle: 'Motion & Craft Shrine',
    tagline: 'Interactive screen composition, timing & visual delight',
    levelLabel: 'Creative UI Exploration',
    accentColor: '#f2c179',
    glowColor: 'rgba(242, 193, 121, 0.34)',
    worldX: 472,
    summary:
      'Bringing static screens to life through crisp motion pacing, playful micro-interactions, and spatial storytelling right in the browser.',
    animationHint: 'Bouncing pixel sprite & live frame-rate meter',
    skills: ['Interactive Prototypes', 'Screen Layouts', 'UI Composition', 'HTML5 Canvas', 'Motion Timing'],
    evidenceTitle: 'Player 01 Portfolio Diorama',
    evidenceText:
      'Custom 16-bit side-scrolling showcase combining nearest-neighbor pixel rendering, state-machine animations, and parallax depth.',
  },
  {
    id: 'tooling',
    label: 'Tooling / DevOps',
    shortLabel: 'TOOLING',
    zoneTitle: 'Delivery Conveyor Shrine',
    tagline: 'Design handoff, organization & calm team execution',
    levelLabel: 'Daily Toolkit',
    accentColor: '#98a6d4',
    glowColor: 'rgba(152, 166, 212, 0.34)',
    worldX: 584,
    summary:
      'Keeping design files, documentation, schedules, and collaborative handoffs organized so teams ship thoughtfully and reliably.',
    animationHint: 'Shipping crate conveyor & deploy beacon',
    skills: ['Figma', 'Microsoft PowerPoint', 'Microsoft Excel', 'Documentation', 'Organized Multitasking'],
    evidenceTitle: 'Tutoring & Barista Teamwork',
    evidenceText:
      'Honed punctual, reliable execution, clear explanations, and calm coordination across fast-paced team environments.',
  },
];
