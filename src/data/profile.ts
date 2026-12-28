/**
 * Central profile configuration for Ariunbaigal Enkhtuvshin.
 * Edit this file to update bio, projects, experience, strengths, and links.
 */

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  period: string;
  summary: string;
  highlights: string[];
  tools: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  summary: string;
  strengthsBuilt: string[];
}

export const HERO_ASSETS = {
  poster: '/src/assets/images/hero_pixel_poster_1798420126907.jpg',
  portrait: '/src/assets/images/hero_pixel_portrait_1798420126500.jpg',
  skyBackdrop: '/src/assets/images/sanctum_sky_backdrop_1798420126006.jpg',
  cvPdf: '/assets/aistudio/ariunbaigali-cv_EN_d25a6c6a.pdf',
} as const;

export const PROFILE = {
  playerTag: 'Player 01',
  name: 'Ariunbaigal Enkhtuvshin',
  shortName: 'Ariunbaigal',
  role: 'UI/UX Engineering Student · Frontend & Digital Product Design',
  shortRole: 'UI/UX Engineer & Product Designer',
  education: 'University of Finance and Economics (UFE), 3rd-Year Undergraduate',
  location: 'Ulaanbaatar, Mongolia',
  oneLineBio:
    "Hi! I'm a 3rd-year UI/UX Engineering student at UFE in Ulaanbaatar, combining thoughtful design and web technology to build intuitive, easy-to-use solutions.",
  fullBio:
    'Third-year UI/UX Engineering student with hands-on experience in web development and digital product design. Focused on understanding user needs and combining design with technology to build intuitive, easy-to-use solutions. Adaptable in collaborative team environments with strong interpersonal and communication skills.',
  dialogueLines: [
    "Hi! I'm Ariunbaigal Enkhtuvshin — a 3rd-year UI/UX Engineering student at UFE in Ulaanbaatar.",
    'I combine thoughtful digital product design with frontend engineering to craft intuitive, easy-to-use web experiences.',
  ],
  cvUrl: HERO_ASSETS.cvPdf,
  email: 'ariunbaigali9@gmail.com',
  technicalSkills: [
    'HTML, CSS, JavaScript, React',
    'Java',
    'Frontend Development',
    'Backend Development',
    'Database Fundamentals',
    'AI Enthusiast — Learning practical AI in a Google program',
  ],
  designSkills: [
    'Figma',
    'Digital Product Design',
    'Whiteboarding & Idea Mapping',
    'Microsoft PowerPoint',
    'Microsoft Excel',
  ],
  coreStrengths: [
    'Adaptable & fast learner',
    'Punctual & reliable',
    'Articulate & evidence-based expression',
    'Debate & active discussion',
    'Active listening & respect for diverse viewpoints',
    'Communication & teamwork',
  ],
  projects: [
    {
      id: 'web-dev',
      title: 'Web Development Projects',
      category: 'Frontend Engineering',
      period: '2 Projects',
      summary:
        'Developed two web projects from structure through interface delivery, focusing on clean layout hierarchy and approachable user interactions.',
      highlights: [
        'Planned site structure and semantic page navigation',
        'Built responsive, user-facing interfaces with HTML, CSS, JavaScript, and React',
        'Implemented core frontend flows with attention to usability',
      ],
      tools: ['HTML', 'CSS', 'JavaScript', 'React'],
    },
    {
      id: 'product-design',
      title: 'Digital Product Design Concepts',
      category: 'UI/UX Design',
      period: '4–5 Concepts',
      summary:
        'Designed four to five digital product concepts balancing clear information architecture with visual polish across screens.',
      highlights: [
        'Created UI compositions, screen layouts, and complete user flows',
        'Mapped ideas collaboratively through whiteboarding and structured sketching',
        'Refined prototypes in Figma with usability and readability first',
      ],
      tools: ['Figma', 'User Flows', 'Wireframing', 'Idea Mapping'],
    },
    {
      id: 'pixel-portfolio',
      title: 'Player 01 — Interactive 16-Bit Portfolio',
      category: 'Canvas & Creative UI',
      period: 'Interactive Showcase',
      summary:
        'This playable side-scrolling portfolio translating real UI/UX engineering and frontend foundations into a tactile retro diorama.',
      highlights: [
        'HTML5 Canvas engine with integer nearest-neighbor scaling and multi-layer parallax',
        'Synthesized Web Audio API chiptune sound effects with mute toggle',
        'Accessible Quick Resume / Recruiter Mode alongside keyboard and touch controls',
      ],
      tools: ['React', 'TypeScript', 'HTML5 Canvas', 'Web Audio API'],
    },
  ] as ProjectItem[],
  experience: [
    {
      id: 'tutor',
      role: 'Private Tutor',
      organization: 'Independent',
      summary:
        'Tailored explanations and pacing to each student’s individual needs and level of understanding to support steady academic progress.',
      strengthsBuilt: ['Clear Communication', 'Empathy & Listening', 'Structured Pacing'],
    },
    {
      id: 'barista',
      role: 'Barista',
      organization: 'Cafe Service',
      summary:
        'Interacted daily with customers of diverse needs and personalities, strengthening customer service etiquette, teamwork, and organized multitasking in fast-paced environments.',
      strengthsBuilt: ['Teamwork', 'Organized Multitasking', 'Composure Under Pressure'],
    },
  ] as ExperienceItem[],
} as const;
