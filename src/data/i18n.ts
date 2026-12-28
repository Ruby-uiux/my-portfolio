import type { SkillStationId } from './skills';

export type Language = 'en' | 'mn';

export interface LocalizedStationCopy {
  label: string;
  shortLabel: string;
  zoneTitle: string;
  tagline: string;
  levelLabel: string;
  summary: string;
  skills: string[];
  evidenceTitle: string;
  evidenceText: string;
}

export interface LocalizedProjectCopy {
  title: string;
  category: string;
  period: string;
  summary: string;
  highlights: string[];
  tools: string[];
}

export interface LocalizedExperienceCopy {
  role: string;
  organization: string;
  summary: string;
  strengthsBuilt: string[];
}

export interface TranslationPack {
  hud: {
    shrinesCounter: (visited: number, total: number) => string;
    shardsCounter: (collected: number, total: number) => string;
    poster: string;
    posterTitle: string;
    crt: string;
    crtTitle: string;
    sfxOn: string;
    sfxOff: string;
    sfxAriaMute: string;
    sfxAriaEnable: string;
    bgmOn: string;
    bgmOff: string;
    bgmAriaMute: string;
    bgmAriaEnable: string;
    quickResume: string;
    gameView: string;
    langSwitchAria: string;
  };
  title: {
    kicker: string;
    headingLine1: string;
    headingLine2: string;
    subtitle: string;
    pressStart: string;
    skillSanctum: string;
    sfxOn: string;
    sfxOff: string;
    bgmOn: string;
    bgmOff: string;
    quickResumeView: string;
    heroPoster: string;
    viewFullPoster: string;
    posterAlt: string;
  };
  dialogue: {
    name: string;
    education: string;
    role: string;
    bio: string;
    typingHint: string;
    readyHint: string;
    skipText: string;
    meetMySkills: string;
    portraitAlt: string;
  };
  sanctum: {
    allExplored: string;
    allShards: string;
    openQuickResume: string;
    dismiss: string;
    controlsHint: string;
    fpsLabel: string;
    shardPop: string;
    exploredFraction: (visited: number, total: number) => string;
    toolsHeading: string;
    closeCardAria: string;
  };
  touch: {
    moveLeft: string;
    moveRight: string;
    inspect: string;
  };
  posterModal: {
    heading: string;
    save: string;
    closeAria: string;
  };
  resume: {
    kicker: string;
    name: string;
    role: string;
    education: string;
    location: string;
    fullBio: string;
    openCvPdf: string;
    email: string;
    backToGame: string;
    posterLink: string;
    secSkills: string;
    technicalSkillsHeading: string;
    designSkillsHeading: string;
    shrinesHeading: string;
    secProjects: string;
    secExperience: string;
    secStrengths: string;
    technicalSkills: string[];
    designSkills: string[];
    coreStrengths: string[];
    projects: Record<string, LocalizedProjectCopy>;
    experience: Record<string, LocalizedExperienceCopy>;
  };
  stations: Record<SkillStationId, LocalizedStationCopy>;
}

export const TRANSLATIONS: Record<Language, TranslationPack> = {
  en: {
    hud: {
      shrinesCounter: (v, t) => `Shrines ${v}/${t}`,
      shardsCounter: (c, t) => `Shards ${c}/${t}`,
      poster: 'Poster',
      posterTitle: 'View 16-bit hero poster',
      crt: 'CRT',
      crtTitle: 'Toggle subtle CRT scanlines',
      sfxOn: 'SFX',
      sfxOff: 'Muted',
      sfxAriaMute: 'Mute sound effects',
      sfxAriaEnable: 'Enable sound effects',
      bgmOn: 'BGM',
      bgmOff: 'BGM Off',
      bgmAriaMute: 'Mute background music',
      bgmAriaEnable: 'Enable background music',
      quickResume: 'Quick Resume',
      gameView: 'Game View',
      langSwitchAria: 'Switch language between Mongolian and English',
    },
    title: {
      kicker: 'Player 01 · Ulaanbaatar',
      headingLine1: "Ariunbaigal's",
      headingLine2: 'Pixel Portfolio',
      subtitle:
        'UI/UX Engineering Student · Frontend & Digital Product Design. Step into a cozy 16-bit twilight diorama to explore my frontend, product design, and engineering toolkit.',
      pressStart: 'Press Start',
      skillSanctum: 'Skill Sanctum',
      sfxOn: 'SFX: On',
      sfxOff: 'SFX: Off',
      bgmOn: 'BGM: On',
      bgmOff: 'BGM: Off',
      quickResumeView: 'Quick Resume View',
      heroPoster: 'Hero Poster',
      viewFullPoster: 'View Full Poster',
      posterAlt:
        '16-bit pixel-art hero poster of Ariunbaigal Enkhtuvshin stepping forward surrounded by glowing skill shrines',
    },
    dialogue: {
      name: 'Ariunbaigal Enkhtuvshin',
      education: 'University of Finance and Economics (UFE), 3rd-Year Undergraduate',
      role: 'UI/UX Engineering Student · Frontend & Digital Product Design',
      bio: "Hi! I'm a 3rd-year UI/UX Engineering student at UFE in Ulaanbaatar, combining thoughtful design and web technology to build intuitive, easy-to-use solutions.",
      typingHint: 'Press Space to finish text',
      readyHint: 'Press Space / Enter to continue',
      skipText: 'Skip Text',
      meetMySkills: 'Meet My Skills',
      portraitAlt: 'Pixel-art portrait of Ariunbaigal Enkhtuvshin',
    },
    sanctum: {
      allExplored: 'All 5 Skill Shrines Explored!',
      allShards: 'All 5 Skill Shards Collected!',
      openQuickResume: 'Open Quick Resume',
      dismiss: 'Dismiss',
      controlsHint: 'Move with WASD / Arrows or Click a Shrine or Shard · Space / E to Inspect',
      fpsLabel: 'FPS',
      shardPop: '+1 SHARD',
      exploredFraction: (v, t) => `${v}/${t} explored`,
      toolsHeading: 'Tools & Focus',
      closeCardAria: 'Close skill card',
    },
    touch: {
      moveLeft: 'Move left',
      moveRight: 'Move right',
      inspect: 'Inspect',
    },
    posterModal: {
      heading: 'Hero Poster',
      save: 'Save',
      closeAria: 'Close poster modal',
    },
    resume: {
      kicker: 'Quick Resume · Ulaanbaatar, Mongolia',
      name: 'Ariunbaigal Enkhtuvshin',
      role: 'UI/UX Engineering Student · Frontend & Digital Product Design',
      education: 'University of Finance and Economics (UFE), 3rd-Year Undergraduate',
      location: 'Ulaanbaatar, Mongolia',
      fullBio:
        'Third-year UI/UX Engineering student with hands-on experience in web development and digital product design. Focused on understanding user needs and combining design with technology to build intuitive, easy-to-use solutions. Adaptable in collaborative team environments with strong interpersonal and communication skills.',
      openCvPdf: 'Open CV PDF',
      email: 'Email',
      backToGame: 'Back to Game',
      posterLink: 'Poster',
      secSkills: '01. Skills & Toolkit',
      technicalSkillsHeading: 'Technical Skills',
      designSkillsHeading: 'Design & Productivity',
      shrinesHeading: 'Skill Sanctum Stations',
      secProjects: '02. Projects & Design Work',
      secExperience: '03. Experience',
      secStrengths: '04. Core Strengths',
      technicalSkills: [
        'HTML, CSS, JavaScript, React',
        'Java',
        'Frontend Development',
        'Backend Development',
        'Database Fundamentals',
        'AI Enthusiast — Learning how to make things easier with AI (Google program)',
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
      projects: {
        'web-dev': {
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
        'product-design': {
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
        'pixel-portfolio': {
          title: 'Player 01 — Interactive 16-Bit Portfolio',
          category: 'Canvas & Creative UI',
          period: 'Interactive Showcase',
          summary:
            'This playable side-scrolling portfolio translating real UI/UX engineering and frontend foundations into a tactile retro diorama.',
          highlights: [
            'HTML5 Canvas engine with nearest-neighbor pixel scaling and multi-layer parallax',
            'Synthesized Web Audio API chiptune BGM & SFX with separate mute toggles',
            'Accessible Quick Resume mode alongside bilingual MN/EN switching',
          ],
          tools: ['React', 'TypeScript', 'HTML5 Canvas', 'Web Audio API'],
        },
      },
      experience: {
        tutor: {
          role: 'Private Tutor',
          organization: 'Independent',
          summary:
            'Tailored explanations and pacing to each student’s individual needs and level of understanding to support steady academic progress.',
          strengthsBuilt: ['Clear Communication', 'Empathy & Listening', 'Structured Pacing'],
        },
        barista: {
          role: 'Barista',
          organization: 'Cafe Service',
          summary:
            'Interacted daily with customers of diverse needs and personalities, strengthening customer service etiquette, teamwork, and organized multitasking in fast-paced environments.',
          strengthsBuilt: ['Teamwork', 'Organized Multitasking', 'Composure Under Pressure'],
        },
      },
    },
    stations: {
      frontend: {
        label: 'Frontend / UI',
        shortLabel: 'UI & WEB',
        zoneTitle: 'Drafting Viewport Shrine',
        tagline: 'Semantic layouts, crisp interfaces & React builds',
        levelLabel: 'Core Practice · Hands-On',
        summary:
          'Translating user needs into structured, responsive web interfaces that feel effortless to navigate and visually cohesive.',
        skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Responsive UI', 'User-Facing Flows'],
        evidenceTitle: 'Web Development Projects (2 Builds)',
        evidenceText:
          'Contributed directly to site structure, user-facing interfaces, and core frontend implementation across two hands-on web projects.',
      },
      backend: {
        label: 'Backend / APIs',
        shortLabel: 'BACKEND',
        zoneTitle: 'Clockwork Logic Shrine',
        tagline: 'Structured code, Java fundamentals & data thinking',
        levelLabel: 'Working Foundations',
        summary:
          'Building dependable application logic and database fundamentals behind the scenes so every interface sits on clean, organized data.',
        skills: ['Java', 'Backend Development', 'Database Fundamentals', 'Data Modeling', 'Structured Logic'],
        evidenceTitle: 'UFE UI/UX Engineering Curriculum',
        evidenceText:
          'Practical foundation in backend logic and database concepts supporting full-flow understanding from screen interactions to stored records.',
      },
      ai: {
        label: 'AI Enthusiast',
        shortLabel: 'AI LAB',
        zoneTitle: 'AI Workflow Shrine',
        tagline: 'Learning practical AI with Google to make tasks easier',
        levelLabel: 'AI Enthusiast · Google Program',
        summary:
          'Currently learning practical AI skills in a Google program focused on how to make everyday tasks, learning, and product workflows simpler and easier with AI.',
        skills: [
          'AI Enthusiast',
          'Google AI Program (Learning)',
          'Making Everyday Tasks Easier with AI',
          'AI-Assisted Workflows',
          'Digital Product Design',
          'Whiteboarding & Idea Mapping',
        ],
        evidenceTitle: 'Google AI Program & Product Design',
        evidenceText:
          'Actively building hands-on AI habits through a Google program to simplify real-world tasks, paired with 4–5 digital product design concepts.',
      },
      canvas: {
        label: 'Game / Canvas',
        shortLabel: 'CANVAS',
        zoneTitle: 'Motion & Craft Shrine',
        tagline: 'Interactive screen composition, timing & visual delight',
        levelLabel: 'Creative UI Exploration',
        summary:
          'Bringing static screens to life through crisp motion pacing, playful micro-interactions, and spatial storytelling right in the browser.',
        skills: ['Interactive Prototypes', 'Screen Layouts', 'UI Composition', 'HTML5 Canvas', 'Motion Timing'],
        evidenceTitle: 'Player 01 Portfolio Diorama',
        evidenceText:
          'Custom 16-bit side-scrolling showcase combining nearest-neighbor pixel rendering, state-machine animations, and parallax depth.',
      },
      tooling: {
        label: 'Tooling / DevOps',
        shortLabel: 'TOOLING',
        zoneTitle: 'Delivery Conveyor Shrine',
        tagline: 'Design handoff, organization & calm team execution',
        levelLabel: 'Daily Toolkit',
        summary:
          'Keeping design files, documentation, schedules, and collaborative handoffs organized so teams ship thoughtfully and reliably.',
        skills: ['Figma', 'Microsoft PowerPoint', 'Microsoft Excel', 'Documentation', 'Organized Multitasking'],
        evidenceTitle: 'Tutoring & Barista Teamwork',
        evidenceText:
          'Honed punctual, reliable execution, clear explanations, and calm coordination across fast-paced team environments.',
      },
    },
  },
  mn: {
    hud: {
      shrinesCounter: (v, t) => `Бүтээл ${v}/${t}`,
      shardsCounter: (c, t) => `Хэлтэрхий ${c}/${t}`,
      poster: 'Зурагт хуудас',
      posterTitle: '16-бит баатрын зурагт хуудсыг үзэх',
      crt: 'CRT',
      crtTitle: 'CRT зураасан хээг асаах/унтраах',
      sfxOn: 'SFX',
      sfxOff: 'Дуугүй',
      sfxAriaMute: 'Эффектийн дууг хаах',
      sfxAriaEnable: 'Эффектийн дууг нээх',
      bgmOn: 'Хөгжим',
      bgmOff: 'Хөгжимгүй',
      bgmAriaMute: 'Арын хөгжмийг хаах',
      bgmAriaEnable: 'Арын хөгжмийг нээх',
      quickResume: 'Товч CV',
      gameView: 'Тоглоом',
      langSwitchAria: 'Монгол болон Англи хэл солих',
    },
    title: {
      kicker: 'Тоглогч 01 · Улаанбаатар',
      headingLine1: 'Ариунбайгалийн',
      headingLine2: 'Пиксел Портфолио',
      subtitle:
        'UI/UX инженерчлэлийн оюутан · Фронтенд ба дижитал бүтээгдэхүүний дизайн. 16-бит үдшийн ертөнцөөр аялж миний ур чадвар, төслүүдтэй танилцаарай.',
      pressStart: 'Эхлүүлэх',
      skillSanctum: 'Ур чадварын ордон',
      sfxOn: 'SFX: Нээлттэй',
      sfxOff: 'SFX: Хаалттай',
      bgmOn: 'Хөгжим: Нээлттэй',
      bgmOff: 'Хөгжим: Хаалттай',
      quickResumeView: 'Товч CV харах',
      heroPoster: 'Зурагт хуудас',
      viewFullPoster: 'Бүтнээр нь үзэх',
      posterAlt:
        'Ур чадварын сүмүүдийн дунд зогсох Ариунбайгаль Энхтүвшингийн 16-бит пиксел зурагт хуудас',
    },
    dialogue: {
      name: 'Ариунбайгаль Энхтүвшин',
      education: 'Санхүү Эдийн Засгийн Их Сургууль (СЭЗИС), 3-р курсийн оюутан',
      role: 'UI/UX инженерчлэлийн оюутан · Фронтенд ба дижитал бүтээгдэхүүний дизайн',
      bio: 'Сайн байна уу! Би Улаанбаатарын СЭЗИС-ийн UI/UX инженерчлэлийн 3-р курсийн оюутан. Хэрэглэгчийн хэрэгцээнд нийцсэн энгийн, ойлгомжтой шийдэл бүтээхийн тулд дизайн ба технологийг хослуулдаг.',
      typingHint: 'Текст дуусгах бол Space дарна уу',
      readyHint: 'Үргэлжлүүлэх бол Space / Enter дарна уу',
      skipText: 'Алгасах',
      meetMySkills: 'Ур чадваруудтай танилцах',
      portraitAlt: 'Ариунбайгаль Энхтүвшингийн пиксел хөрөг',
    },
    sanctum: {
      allExplored: 'Бүх 5 ур чадварын сүмийг үзлээ!',
      allShards: 'Бүх 5 ур чадварын хэлтэрхийг цуглууллаа!',
      openQuickResume: 'Товч CV нээх',
      dismiss: 'Хаах',
      controlsHint: 'WASD / Сум товчоор алхах эсвэл Сүм, Хэлтэрхий дээр дарна уу · Space / E — Шалгах',
      fpsLabel: 'FPS',
      shardPop: '+1 ХЭЛТЭРХИЙ',
      exploredFraction: (v, t) => `${v}/${t} үзсэн`,
      toolsHeading: 'Хэрэгсэл ба чиглэл',
      closeCardAria: 'Мэдээллийн картыг хаах',
    },
    touch: {
      moveLeft: 'Зүүн тийш алхах',
      moveRight: 'Баруун тийш алхах',
      inspect: 'Шалгах',
    },
    posterModal: {
      heading: 'Зурагт хуудас',
      save: 'Хадгалах',
      closeAria: 'Зурагт хуудсыг хаах',
    },
    resume: {
      kicker: 'Товч CV · Улаанбаатар, Монгол',
      name: 'Ариунбайгаль Энхтүвшин',
      role: 'UI/UX инженерчлэлийн оюутан · Фронтенд ба дижитал бүтээгдэхүүний дизайн',
      education: 'Санхүү Эдийн Засгийн Их Сургууль (СЭЗИС), 3-р курсийн оюутан',
      location: 'Улаанбаатар, Монгол',
      fullBio:
        'Вэб хөгжүүлэлт болон дижитал бүтээгдэхүүний дизайны практик туршлагатай UI/UX инженерчлэлийн 3-р курсийн оюутан. Хэрэглэгчийн хэрэгцээг ойлгож, дизайн болон технологийг хослуулан ойлгомжтой, хэрэглэхэд хялбар шийдэл бүтээхэд анхаардаг. Багаар ажиллах чадвар сайтай, дасан зохицох хурдтай, харилцааны өндөр соёлтой.',
      openCvPdf: 'CV PDF нээх',
      email: 'Имэйл',
      backToGame: 'Тоглоом руу буцах',
      posterLink: 'Зурагт хуудас',
      secSkills: '01. Ур чадвар ба хэрэгсэл',
      technicalSkillsHeading: 'Техникийн ур чадвар',
      designSkillsHeading: 'Дизайн ба бүтээмж',
      shrinesHeading: 'Ур чадварын ордон дахь хэсгүүд',
      secProjects: '02. Төсөл ба дизайны ажлууд',
      secExperience: '03. Туршлага',
      secStrengths: '04. Давуу талууд',
      technicalSkills: [
        'HTML, CSS, JavaScript, React',
        'Java',
        'Фронтенд хөгжүүлэлт',
        'Бэкэнд хөгжүүлэлт',
        'Өгөгдлийн сангийн суурь',
        'AI сонирхогч — Google хөтөлбөрөөр AI ашиглан ажлаа хялбарчлах чадвар сурч буй',
      ],
      designSkills: [
        'Figma',
        'Дижитал бүтээгдэхүүний дизайн',
        'Санаа зураглах ба самбарт буулгах',
        'Microsoft PowerPoint',
        'Microsoft Excel',
      ],
      coreStrengths: [
        'Дасан зохицох ба хурдан суралцах чадвар',
        'Цаг баримталдаг, найдвартай',
        'Баримт нотолгоонд суурилсан оновчтой илэрхийлэл',
        'Мэтгэлцээн ба идэвхтэй хэлэлцүүлэг',
        'Бусдын үзэл бодлыг хүндэтгэж сонсох чадвар',
        'Харилцаа ба багаар ажиллах чадвар',
      ],
      projects: {
        'web-dev': {
          title: 'Вэб хөгжүүлэлтийн төслүүд',
          category: 'Фронтенд инженерчлэл',
          period: '2 төсөл',
          summary:
            'Вэб сайтын бүтэц, хэрэглэгчдэд харагдах интерфейс болон үндсэн фронтенд хөгжүүлэлтийг хариуцан хоёр төсөл бүтээсэн.',
          highlights: [
            'Сайтын бүтэц, ойлгомжтой навигацийг төлөвлөсөн',
            'HTML, CSS, JavaScript, React ашиглан хариу үйлдэл сайтай интерфейс хөгжүүлсэн',
            'Хэрэглэхэд хялбар байдалд төвлөрөн үндсэн урсгалуудыг хэрэгжүүлсэн',
          ],
          tools: ['HTML', 'CSS', 'JavaScript', 'React'],
        },
        'product-design': {
          title: 'Дижитал бүтээгдэхүүний дизайны концепциуд',
          category: 'UI/UX дизайн',
          period: '4–5 концепц',
          summary:
            'Мэдээллийн тодорхой бүтэц болон өнгө үзэмжийг тэнцвэржүүлсэн 4–5 дижитал бүтээгдэхүүний концепцийг загварчилсан.',
          highlights: [
            'UI зохиомж, дэлгэцийн байршил болон хэрэглэгчийн бүрэн урсгалыг боловсруулсан',
            'Санааг хамтдаа самбарт буулгаж, бүтэцтэй ноорог хийсэн',
            'Figma дээр уншигдах байдал, хэрэглээнд төвлөрч прототип сайжруулсан',
          ],
          tools: ['Figma', 'User Flows', 'Wireframing', 'Санаа зураглал'],
        },
        'pixel-portfolio': {
          title: 'Тоглогч 01 — Интерактив 16-бит портфолио',
          category: 'Canvas ба креатив UI',
          period: 'Интерактив үзүүлэн',
          summary:
            'UI/UX инженерчлэл болон фронтенд суурь ур чадварыг тоглоомын ретро диорам хэлбэрээр харуулсан интерактив портфолио.',
          highlights: [
            'HTML5 Canvas, nearest-neighbor пиксел масштаб, олон давхаргат параллакс',
            'Web Audio API-аар бүтээсэн чиптүн арын хөгжим ба эффектийн дуу',
            'Монгол/Англи хэл солигч болон хүртээмжтэй Товч CV горим',
          ],
          tools: ['React', 'TypeScript', 'HTML5 Canvas', 'Web Audio API'],
        },
      },
      experience: {
        tutor: {
          role: 'Хувийн багш',
          organization: 'Бие даасан',
          summary:
            'Сурагч бүрийн ойлголт, хурдад тохируулан тайлбарлаж, хичээлийн тогтвортой ахиц дэвшлийг дэмжин ажилласан.',
          strengthsBuilt: ['Тодорхой тайлбар', 'Анхааралтай сонсох', 'Төлөвлөсөн хурд'],
        },
        barista: {
          role: 'Бариста',
          organization: 'Кофе үйлчилгээ',
          summary:
            'Өөр өөр хэрэгцээтэй үйлчлүүлэгчидтэй өдөр бүр харилцаж, үйлчилгээний соёл, багаар ажиллах болон хурдтай орчинд эмх цэгцтэй олон ажил амжуулах чадвараа хөгжүүлсэн.',
          strengthsBuilt: ['Багаар ажиллах', 'Эмх цэгцтэй зохион байгуулалт', 'Ачаалал даах чадвар'],
        },
      },
    },
    stations: {
      frontend: {
        label: 'Фронтенд / UI',
        shortLabel: 'UI & WEB',
        zoneTitle: 'Ноорог ба Интерфейсийн сүм',
        tagline: 'Ойлгомжтой бүтэц, цэвэрхэн интерфейс ба React',
        levelLabel: 'Үндсэн дадлага · Практик',
        summary:
          'Хэрэглэгчийн хэрэгцээг ойлгомжтой, уян хатан, харахад таатай вэб интерфейс болгон хувиргадаг.',
        skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Responsive UI', 'Хэрэглэгчийн урсгал'],
        evidenceTitle: 'Вэб хөгжүүлэлтийн төслүүд (2 төсөл)',
        evidenceText:
          'Хоёр практик вэб төслийн бүтэц, хэрэглэгчдэд харагдах интерфейс, үндсэн фронтенд хөгжүүлэлтэд шууд хувь нэмэр оруулсан.',
      },
      backend: {
        label: 'Бэкэнд / API',
        shortLabel: 'БЭКЭНД',
        zoneTitle: 'Логик ба Өгөгдлийн сүм',
        tagline: 'Бүтэцтэй код, Java суурь ба өгөгдлийн сэтгэлгээ',
        levelLabel: 'Ажиллах суурь мэдлэг',
        summary:
          'Интерфейс бүр эмх цэгцтэй, найдвартай өгөгдөл дээр суурилахад туслах логик ба өгөгдлийн сангийн суурь.',
        skills: ['Java', 'Бэкэнд хөгжүүлэлт', 'Өгөгдлийн сангийн суурь', 'Өгөгдөл загварчлал', 'Логик бүтэц'],
        evidenceTitle: 'СЭЗИС UI/UX инженерчлэлийн хөтөлбөр',
        evidenceText:
          'Дэлгэцийн үйлдлээс эхлэн өгөгдөл хадгалалт хүртэлх урсгалыг ойлгоход туслах бэкэнд ба өгөгдлийн сангийн суурь.',
      },
      ai: {
        label: 'AI сонирхогч',
        shortLabel: 'AI ЛАБ',
        zoneTitle: 'AI ба Хялбаршуулсан урсгалын сүм',
        tagline: 'Google хөтөлбөрөөр AI ашиглан ажлаа хялбарчилж сурч буй',
        levelLabel: 'AI сонирхогч · Google хөтөлбөр',
        summary:
          'Одоогоор Google-ийн хөтөлбөрт хамрагдаж, өдөр тутмын ажил, суралцах үйл явц болон дизайны урсгалыг AI ашиглан хэрхэн илүү хялбар болгох талаар практик ур чадвар эзэмшиж байна.',
        skills: [
          'AI сонирхогч',
          'Google AI хөтөлбөр (Сурч буй)',
          'AI ашиглан өдөр тутмын ажлаа хялбарчлах',
          'AI тусламжтай ажлын урсгал',
          'Дижитал бүтээгдэхүүний дизайн',
          'Самбарт санаа зураглах',
        ],
        evidenceTitle: 'Google AI хөтөлбөр ба бүтээгдэхүүний дизайн',
        evidenceText:
          'Бодит ажлыг хялбарчлах практик AI дадлыг Google хөтөлбөрөөр хөгжүүлж, 4–5 дижитал бүтээгдэхүүний концепцтой хослуулж байна.',
      },
      canvas: {
        label: 'Тоглоом / Canvas',
        shortLabel: 'CANVAS',
        zoneTitle: 'Хөдөлгөөн ба Урлалын сүм',
        tagline: 'Интерактив зохиомж, хэмнэл ба харагдахуйц таашаал',
        levelLabel: 'Креатив UI туршилт',
        summary:
          'Энгийн дэлгэцэд жижиг хөдөлгөөн, зөв хэмнэл, орон зайн өгүүлэмж нэмж амьдруулах сонирхолтой.',
        skills: ['Интерактив прототип', 'Дэлгэцийн байршил', 'UI зохиомж', 'HTML5 Canvas', 'Хөдөлгөөний хэмнэл'],
        evidenceTitle: 'Тоглогч 01 портфолио диорам',
        evidenceText:
          'Nearest-neighbor пиксел зураглал, төлөвийн машин бүхий анимаци, параллакс гүнийг хослуулсан 16-бит үзүүлэн.',
      },
      tooling: {
        label: 'Хэрэгсэл / Баг',
        shortLabel: 'ХЭРЭГСЭЛ',
        zoneTitle: 'Эмх цэгц ба Хүргэлтийн сүм',
        tagline: 'Дизайн шилжүүлэг, зохион байгуулалт ба найдвартай ажиллагаа',
        levelLabel: 'Өдөр тутмын хэрэгсэл',
        summary:
          'Дизайн файл, баримт бичиг, хуваарь, багийн шилжүүлгийг цэгцтэй хөтөлж найдвартай үр дүнд хүргэдэг.',
        skills: ['Figma', 'Microsoft PowerPoint', 'Microsoft Excel', 'Баримтжуулалт', 'Эмх цэгцтэй ажиллагаа'],
        evidenceTitle: 'Багшлах ба баристагийн туршлага',
        evidenceText:
          'Цаг баримталсан, найдвартай гүйцэтгэл, тодорхой тайлбар болон хурдтай орчинд тайван зохицож ажиллах чадварыг хөгжүүлсэн.',
      },
    },
  },
};
