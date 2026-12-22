/**
 * CENTRALIZED PORTFOLIO CONFIGURATION
 * -----------------------------------
 * Update your personal info, social links, resume URL, contact email,
 * portrait photo, projects, skills, achievements, and timeline right here.
 * No need to edit multiple components.
 */

export interface ProjectGalleryItem {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface ProjectItem {
  id: string;
  index: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  badge?: string;
  statement: string;
  shortIntro: string;
  problem: string;
  solution: string;
  architecture: string;
  features: string[];
  challenges: string[];
  contribution: string;
  /** 4–6 technologies displayed on the Selected Works card */
  cardStack: string[];
  /** Full verified technology list displayed inside the case study drawer */
  technologies: string[];
  githubUrl?: string;
  githubNote?: string;
  liveUrl?: string;
  deploymentNote?: string;
  /** Optional real screenshot path under /public/assets/projects/ */
  coverImage?: string;
  coverWidth?: number;
  coverHeight?: number;
  /** Optional verified gallery screenshots */
  gallery?: ProjectGalleryItem[];
  /** Planned screenshot slots when real captures are still pending */
  plannedScreenshots?: string[];
  /** Visual plate theme used when no real screenshot is supplied */
  plateVariant: 'briefready' | 'edupilot' | 'docuintel' | 'missingperson';
  /** Clear label reminding where to drop a replacement screenshot */
  screenshotSlotHint: string;
  hasRealScreenshot: boolean;
  /** Reserved entry awaiting finalized content */
  contentPending?: boolean;
  /** Optional verification disclaimer shown inside the drawer */
  verificationNote?: string;
}

export interface TimelineEntry {
  period: string;
  role: string;
  organization: string;
}

export interface SkillGroup {
  index: string;
  category: string;
  summary: string;
  items: string[];
}

export interface ApproachCard {
  index: string;
  dots: number;
  title: string;
  body: string;
}

export interface AchievementItem {
  label: string;
  title: string;
}

export const SITE_CONFIG = {
  identity: {
    firstName: 'SHRUTI',
    lastNamePrefix: 'RO',
    lastNameScript: 'WLO',
    fullName: 'Shruti Rowlo',
    roleLine: 'AI ENGINEER & PYTHON DEVELOPER FOCUSED ON BUILDING INTELLIGENT, USABLE SYSTEMS.',
    locationLabel: 'MUMBAI',
    timezone: 'Asia/Kolkata',
    timezoneAbbr: 'IST',
    degreeLine: 'B.TECH IT · A. P. SHAH INSTITUTE OF TECHNOLOGY',
    university: 'University of Mumbai',
    yearStanding: 'Third-year engineering student',
    copyrightYear: '2026',
  },

  /**
   * Keep email empty (`''`) until you confirm publishing it publicly.
   * When ready, replace `email` with your address (e.g. 'you@example.com')
   * and set `publishEmail: true`.
   */
  contact: {
    publishEmail: false,
    email: '',
    emailPlaceholderLabel: 'EMAIL (CONFIGURE IN portfolio.ts)',
    github: 'https://github.com/Shrutirowlo',
    linkedin: 'https://www.linkedin.com/in/shruti-rowlo/',
    /** Resume PDF served from /public/assets/resume/Shruti_Rowlo_Resume.pdf */
    resumeUrl: '/assets/resume/Shruti_Rowlo_Resume.pdf',
    resumeFilename: 'Shruti_Rowlo_Resume.pdf',
    resumeLabel: 'DOWNLOAD RESUME',
  },

  /**
   * Place your real portrait photo at `/public/assets/profile/portrait.jpg`
   * and update `portraitSrc` to `'/assets/profile/portrait.jpg'`.
   * Leave empty to display the clean, clearly labeled editable placeholder.
   */
  media: {
    portraitSrc: '',
    portraitAlt: 'Portrait of Shruti Rowlo',
    portraitSlotHint: 'public/assets/profile/portrait.jpg',
    heroCrtImage: '/assets/crt-tv-hero.webp',
    footerCrtImage: '/assets/crt-tv-footer.webp',
  },

  intro: {
    eyebrow: '[ A LITTLE ABOUT ME ]',
    headlineFirst: 'I LIKE BUILDING',
    headlineSecond: 'THINGS THAT THINK.',
    description:
      "Hey, I'm Shruti. An engineering student exploring what happens when curiosity meets code.",
    disciplines: 'AI ENGINEERING / SOFTWARE / AUTOMATION',
  },

  timeline: [
    {
      period: 'NOW',
      role: 'BUILDING INTELLIGENT SYSTEMS',
      organization: 'GENERATIVE AI & AUTOMATION',
    },
    {
      period: '2026',
      role: 'EXPLORING MACHINE INTELLIGENCE',
      organization: 'AI & ML ENGINEERING',
    },
    {
      period: 'AUG – DEC 2025',
      role: 'CO-HEAD OF DESIGN',
      organization: 'OJUS, APSIT',
    },
    {
      period: '2025',
      role: 'FROM CODE TO APPLICATIONS',
      organization: 'PYTHON & BACKEND DEVELOPMENT',
    },
    {
      period: '2024',
      role: 'WHERE IT ALL BEGAN',
      organization: 'B.TECH — INFORMATION TECHNOLOGY',
    },
  ] satisfies TimelineEntry[],
  journeyCaption: '[ STILL FIGURING THINGS OUT. STILL BUILDING. ]',

  projects: [
    {
      id: 'briefready',
      index: '01',
      slug: 'briefready',
      title: 'BriefReady',
      subtitle: 'AI Requirement Clarification & Scope Governance',
      category: 'AI / SaaS / Requirements Engineering',
      year: '2026',
      badge: 'LIVE DEMO',
      statement: 'CLARITY BEFORE CODE.',
      shortIntro:
        'An AI-powered requirements clarification and scope governance platform that helps teams turn vague client expectations into structured, actionable project briefs.',
      problem:
        'Teams frequently start engineering from ambiguous conversations, scattered notes, and unstated assumptions. Missing requirements and conflicting expectations surface late in development as rework and scope creep.',
      solution:
        'BriefReady structures raw project notes and client inputs into clear requirement records, classifies confirmed versus unclear and missing items, supports client clarification workflows, and tracks scope changes over time.',
      architecture:
        'A React and TypeScript frontend communicates with a FastAPI and Python backend backed by SQLAlchemy and SQLite. Gemini API powers requirement analysis and clarification workflows, while integrations connect requirements to GitHub coverage tracking and Jira.',
      features: [
        'AI-powered requirement analysis',
        'Confirmed, unclear, and missing requirement classification',
        'Ambiguity and contradiction detection',
        'Client clarification workflows and requirement evidence tracking',
        'Scope negotiation and scope creep monitoring',
        'GitHub requirement coverage and Jira integration',
        'Meeting Copilot with multilingual and voice interactions',
      ],
      challenges: [
        'Turning unstructured client conversations into consistent confirmed, unclear, and missing classifications without dropping context.',
        'Preserving evidence traceability as decisions evolve and scope changes are negotiated.',
        'Keeping frontend workflows, relational persistence (SQLAlchemy/SQLite), and AI analysis calls synchronized reliably.',
      ],
      contribution:
        'Contributed as part of the team on backend AI pipelines, requirement clarification flows, and connecting client decisions cleanly into development workflows.',
      cardStack: ['React', 'TypeScript', 'FastAPI', 'Gemini API', 'SQLAlchemy', 'Tailwind CSS'],
      technologies: [
        'React',
        'TypeScript',
        'FastAPI',
        'Python',
        'Gemini API',
        'SQLAlchemy',
        'SQLite',
        'Tailwind CSS',
      ],
      githubNote:
        'Repository URL (github.com/aditipareekCodes/BriefReady) returned HTTP 404 during verification — may be private or renamed.',
      liveUrl: 'https://brief-ready-sand.vercel.app',
      coverImage: '/assets/projects/briefready-live.webp',
      coverWidth: 960,
      coverHeight: 720,
      gallery: [
        {
          src: '/assets/projects/briefready-live.webp',
          alt: 'BriefReady live workspace preview',
          caption: 'Main workspace (live capture)',
          width: 960,
          height: 720,
        },
      ],
      plannedScreenshots: [
        'AI requirement analysis view',
        'Scope Radar',
        'Meeting Copilot',
        'Final project brief',
      ],
      plateVariant: 'briefready',
      screenshotSlotHint: 'public/assets/projects/briefready-live.webp',
      hasRealScreenshot: true,
    },
    {
      id: 'edupilot',
      index: '02',
      slug: 'edupilot',
      title: 'EduPilot',
      subtitle: 'AI Learning Workspace & Study Assistant',
      category: 'AI / EdTech / Learning Platform',
      year: '2026',
      statement: 'TURNING STUDY MATERIAL INTO SOMETHING YOU CAN ACTUALLY LEARN FROM.',
      shortIntro:
        'An AI-powered learning workspace built to help students upload study material, ask source-grounded questions, practise with quizzes, and stay on top of academic deadlines.',
      problem:
        'Academic material is spread across PDFs, Word notes, spreadsheets, and text files. Searching across formats, checking where an answer came from, and turning passive documents into active revision takes manual effort.',
      solution:
        'EduPilot combines multi-format document ingestion with a hybrid local retrieval engine and optional Gemini API generation to answer contextual questions with source citations, alongside quiz, deadline/calendar, and progress modules present in the repository.',
      architecture:
        'React, Vite, Tailwind CSS, and Recharts power the frontend. The Python/FastAPI backend uses Pydantic models, document parsers (PyPDF, python-docx, Pandas, OpenPyXL), and a hybrid retrieval engine combining TF-IDF (0.35), BM25 (0.35), lexical overlap (0.20), and document-name boosting (0.30) with optional Google Gemini API responses and Prometheus instrumentation.',
      features: [
        'Multi-format document upload & parsing (PDF, DOCX, XLSX, CSV, TXT, MD)',
        'Hybrid Retrieval-Augmented Generation (TF-IDF + BM25 + lexical scoring)',
        'Contextual Q&A with grounded source citations and Evidence Echo view',
        'Quiz engine module (backend/app/quiz_engine.py)',
        'Deadline & calendar service routes with confirmation cards',
        'Gamification and recommendation engine modules',
        'Multilingual localization (7 locale files: en, hi, mr, bn, kn, ml, te)',
        'Conflict detection matrix and dynamic Recharts data visualization',
      ],
      challenges: [
        'Combining lexical BM25, TF-IDF cosine similarity, and multilingual query tokenization for consistent retrieval across mixed document formats.',
        'Surfacing conflicting facts across documents transparently instead of silently selecting a single value.',
      ],
      contribution:
        'Built and maintained in my GitHub repository (Shrutirowlo/EduPilot), covering backend RAG retrieval, document ingestion, and frontend workspace components.',
      cardStack: ['React', 'FastAPI', 'Python', 'Gemini API', 'BM25 / TF-IDF', 'Tailwind CSS'],
      technologies: [
        'React',
        'Vite',
        'Tailwind CSS',
        'Recharts',
        'Python',
        'FastAPI',
        'Pydantic',
        'Gemini API',
        'BM25',
        'TF-IDF',
        'scikit-learn',
        'NumPy',
        'PyPDF',
        'python-docx',
        'Pandas',
        'OpenPyXL',
      ],
      githubUrl: 'https://github.com/Shrutirowlo/EduPilot',
      deploymentNote: 'Deployment in progress',
      plannedScreenshots: [
        'Workspace dashboard',
        'Document upload flow',
        'AI Q&A with citations',
        'Deadlines / quiz interface',
      ],
      plateVariant: 'edupilot',
      screenshotSlotHint: 'public/assets/projects/edupilot-cover.webp',
      hasRealScreenshot: false,
      verificationNote:
        'Note: The repository README still carries DocuIntel AI branding and frontend/package.json is named EduMind AI-frontend; all features listed here were verified from the actual code tree (backend/app & frontend/src). Live deployment and voice end-to-end testing are still pending.',
    },
    {
      id: 'docuintel',
      index: '03',
      slug: 'docuintel-ai',
      title: 'DocuIntel AI',
      subtitle: 'Details Pending',
      category: 'AI / Document Intelligence',
      year: '2026',
      badge: 'CONTENT PENDING',
      statement: 'CONTENT PENDING.',
      shortIntro:
        'This entry is reserved for the finalized DocuIntel AI case study. Screenshots, architecture notes, and final copy will be added shortly.',
      problem: 'Final case-study write-up is pending.',
      solution: 'Final case-study write-up is pending.',
      architecture: 'Final architecture notes are pending.',
      features: [],
      challenges: [],
      contribution: 'Final contribution notes are pending.',
      cardStack: ['Python', 'FastAPI', 'React', 'OCR', 'NLP'],
      technologies: ['Python', 'FastAPI', 'React', 'OCR', 'NLP'],
      deploymentNote: 'Content pending',
      plateVariant: 'docuintel',
      screenshotSlotHint: 'public/assets/projects/docuintel-cover.webp',
      hasRealScreenshot: false,
      contentPending: true,
    },
    {
      id: 'missing-person-ai',
      index: '04',
      slug: 'missing-person-ai',
      title: 'Missing Person AI',
      subtitle: 'Multi-Model Facial Recognition & Case Management',
      category: 'Computer Vision / Deep Learning / Social Impact',
      year: '2026',
      statement: 'ONE FACE. THREE MODELS. A MORE INFORMED MATCH.',
      shortIntro:
        'A facial recognition and case-management platform exploring multiple AI recognition approaches to compare submitted photographs against registered missing-person records.',
      problem:
        'Comparing query photographs against large sets of registered records manually is slow and error-prone. Different lighting, angles, and image quality mean a single recognition pipeline has limitations worth inspecting side by side.',
      solution:
        'The FastAPI backend wraps read-only recognition adapters as process-wide singletons, compares submitted photographs against the stored feature galleries, reports per-model availability, logs search history, and links matching labels to MongoDB registered-person records without forcing a match.',
      architecture:
        'Current implementation runs on FastAPI, Python, and MongoDB (a legacy Django backend also exists in the repository). Singleton adapters under app/ai/registry.py load heavy TensorFlow/Keras and InsightFace ONNX models once and serialize inference per adapter. Two pipelines currently run: CNN embeddings with KNN cosine ranking and ArcFace (InsightFace buffalo_l/w600k_r50). A third MediaPipe + KNN adapter is designed to report model_unavailable when its face_landmarker.task asset is absent rather than silently substituting another model.',
      features: [
        'CNN-based facial embedding extraction and cosine-ranked search (running)',
        'ArcFace facial embeddings via InsightFace (running)',
        'MediaPipe + KNN pipeline adapter (currently reports model_unavailable without face_landmarker.task)',
        'Live per-model availability endpoint (GET /api/recognition/availability)',
        'Missing-person registration and MongoDB record linking',
        'Image-based candidate matching with unforced match_found: false handling',
        'Recognition search history tracking',
      ],
      challenges: [
        'Preventing heavy TensorFlow and ONNX models from reloading on every API request using thread-safe singleton adapters.',
        'Linking raw model predictions back to MongoDB registered records strictly by matching the same model’s predicted label — never fabricating a match.',
        'Reporting unavailable assets explicitly (model_unavailable) instead of masking missing MediaPipe dependencies.',
      ],
      contribution:
        'Developed the Missing Person AI repository (Shrutirowlo/missing_person_AI), including the FastAPI backend architecture, read-only model adapters, and MongoDB-backed registration and search workflows.',
      cardStack: ['Python', 'FastAPI', 'React', 'TensorFlow', 'ArcFace', 'MongoDB'],
      technologies: [
        'Python',
        'FastAPI',
        'React',
        'TensorFlow',
        'Keras',
        'ArcFace',
        'InsightFace',
        'OpenCV',
        'MediaPipe',
        'scikit-learn',
        'KNN',
        'MongoDB',
      ],
      githubUrl: 'https://github.com/Shrutirowlo/missing_person_AI/tree/master',
      deploymentNote: 'Deployment in progress',
      plannedScreenshots: [
        'Dashboard',
        'Registration interface',
        'Face recognition search',
        'Candidate-matching results',
        'Model availability screen',
      ],
      plateVariant: 'missingperson',
      screenshotSlotHint: 'public/assets/projects/missing-person-cover.webp',
      hasRealScreenshot: false,
      verificationNote:
        'Current FastAPI backend notes: CNN and ArcFace pipelines are marked operational against local dataset artifacts, while MediaPipe + KNN reports model_unavailable because models/face_landmarker.task is absent. The repository also retains a legacy Django backend. No accuracy percentage is claimed, and this prototype is not a substitute for human verification in real-world investigations.',
    },
  ] satisfies ProjectItem[],

  approach: {
    eyebrow: '[ HOW I WORK ]',
    manifestoStanzas: [
      ["I DON'T KNOW", 'EVERYTHING.'],
      ['BUT I LIKE', 'FIGURING', 'THINGS OUT.'],
    ],
    manifesto: "I DON'T KNOW EVERYTHING.\nBUT I LIKE FIGURING THINGS OUT.",
    cards: [
      {
        index: '001',
        dots: 1,
        title: 'LESS GUESSING, MORE TESTING.',
        body: "I'd rather run an experiment than spend hours assuming something will work.",
      },
      {
        index: '002',
        dots: 2,
        title: 'UNDER THE HOOD.',
        body: 'Getting an API to work is one thing. Understanding what happens behind it is another.',
      },
      {
        index: '003',
        dots: 3,
        title: 'BEYOND THE HAPPY PATH.',
        body: 'Wrong inputs, failed requests, unexpected outputs. I care about what happens when things go wrong.',
      },
      {
        index: '004',
        dots: 4,
        title: 'SIMPLE OVER FANCY.',
        body: 'Not everything needs AI, ten libraries or a complicated architecture.',
      },
    ] satisfies ApproachCard[],
  },

  expertise: {
    headline: 'I HAVE MY FAVOURITES.\nPYTHON IS DEFINITELY ONE OF THEM.',
    subheadline:
      "Most of my work revolves around AI, backend development and automation. The rest depends on what I'm trying to build.",
    groups: [
      {
        index: '001',
        category: 'ARTIFICIAL INTELLIGENCE',
        summary: 'Working with models, experimenting with outputs and building AI-powered applications.',
        items: [
          'Artificial Intelligence',
          'Generative AI',
          'Agentic AI',
          'Machine Learning',
          'Computer Vision',
          'Natural Language Processing (NLP)',
          'Large Language Models (LLMs)',
          'AI Agents',
          'LangChain',
          'LangGraph',
          'Retrieval-Augmented Generation (RAG)',

          'OCR',
        ],
      },
      {
        index: '002',
        category: 'BACKEND DEVELOPMENT',
        summary: 'Everything that happens behind the interface.',
        items: [
          'Python',
          'FastAPI',
          'Django',
          'Django REST Framework',
          'REST APIs',
          'JWT Authentication',
          'SQLAlchemy',
          'MySQL',
          'SQLite',
          'SQL',
        ],
      },
      {
        index: '003',
        category: 'FRONTEND DEVELOPMENT',
        summary: 'Because what I build should look as good as it works.',
        items: ['React', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'Tailwind CSS', 'Vite'],
      },
      {
        index: '004',
        category: 'AUTOMATION & DEVELOPER TOOLS',
        summary: 'Making repetitive tasks less repetitive and debugging less painful.',
        items: [
          'Git',
          'GitHub',
          'Docker',
          'Postman',
          'Linux',
          'n8n',
          'Grafana',
          'Prometheus',
          'Loki',
          'Tempo',
          'OpenTelemetry',
        ],
      },
      {
        index: '005',
        category: 'COMPUTER SCIENCE FUNDAMENTALS',
        summary: 'Understanding what happens underneath the frameworks and libraries I use.',
        items: [
          'Data Structures & Algorithms (DSA)',
          'Object-Oriented Programming (OOP)',
          'Operating Systems (OS)',
          'Computer Networks (CN)',
          'Database Management Systems (DBMS)',
          'System Design',
          'Software Engineering',
        ],
      },
    ] satisfies SkillGroup[],
  },

  about: {
    greetingTag: '[ HELLO WORLD ]',
    greetingName: "I'M SHRUTI ROWLO.",
    greetingBio:
      'A third-year IT student exploring the world of technology beyond my degree.',
    classroomTag: '[ OUTSIDE THE CLASSROOM ]',
    classroomStatement:
      "I've attended 7–8 tech events so far, and counting. From developer meetups to hackathons, I enjoy meeting people, exchanging ideas and experiencing the industry firsthand.",
    moreTag: '[ A LITTLE MORE ABOUT ME ]',
    moreStatement:
      "I'd rather experience it than just read about it. I want to make the most of my college years by exploring opportunities beyond the syllabus.",
  },

  achievements: [
    { label: '01×', title: 'HACKATHON WINNER' },
    { label: '03×', title: 'HACKATHON FINALIST' },
  ] satisfies AchievementItem[],
} as const;
