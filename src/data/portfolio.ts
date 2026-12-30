export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
  current?: boolean;
  appLink?: {
    label: string;
    url: string;
  };
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issued: string;
  category: 'AI & LLM' | 'Kotlin & Mobile' | 'Cloud & Core';
  credentialId?: string;
  credentialUrl?: string;
  skills?: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: 'Shipped Apps' | 'Android / KMP' | 'AI & CV' | 'iOS' | 'Web';
  language: string;
  stars?: number;
  repoUrl?: string;
  liveUrl?: string;
  playStoreUrl?: string;
  appStoreUrl?: string;
  tags: string[];
}

export interface SkillGroup {
  title: string;
  subtitle: string;
  skills: string[];
}

export const PROFILE = {
  name: 'Sudhakar Raju',
  handle: 'sudhakar-r08',
  title: 'Senior Technical Specialist & Mobile Architect',
  subtitle: 'Edge AI, Computer Vision & IoT Specialist · Kotlin, Compose, NDK, TFLite',
  location: 'Chennai, Tamil Nadu, India',
  email: 'sudhakar.r08@gmail.com',
  github: 'https://github.com/sudhakar-r08',
  linkedin: 'https://www.linkedin.com/in/sudhakar-raju',
  website: 'https://sudhakar-r08.github.io',
  yearsExperience: '12+',
  publicRepos: '106',
  certificationsCount: '17',
  bio: 'I am a Senior Technical Specialist and Mobile Architect with over 12 years of experience building scalable mobile systems, enterprise IoT solutions, and edge AI applications. Over my career, I’ve mentored 30+ developers, architected greenfield mobile platforms, and modernized legacy systems for high concurrency and zero-downtime reliability.',
  education: {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Anna University, Chennai',
    period: 'Oct 2010 – Jul 2013',
    grade: '7.6 CGPA',
  },
  awards: [
    {
      title: 'IMPACT AWARD — Going Above & Beyond',
      issuer: 'Engineering Excellence Recognition',
    },
    {
      title: "Best of Next '23",
      issuer: 'Google Cloud Asia Pacific',
    },
    {
      title: 'LinkedIn Skill Assessments Passed',
      issuer: 'Android & Java Verified',
    },
  ],
};

export const PILLARS = [
  {
    id: 'mobile',
    badge: '01 / MOBILE ARCHITECTURE',
    title: 'Kotlin, Compose, KMP & NDK',
    description:
      'Enterprise mobile roadmaps with Kotlin, Jetpack Compose, MVI/MVVM, Clean Architecture, Kotlin Multiplatform, and native C++ via NDK.',
  },
  {
    id: 'realtime',
    badge: '02 / REAL-TIME & IOT',
    title: 'BLE, WebRTC, VoIP & XMPP',
    description:
      'Low-latency video, audio, and chat architectures with WebRTC, VoIP, XMPP, Socket.IO, plus reliable BLE hardware pairing and offline sync.',
  },
  {
    id: 'ai',
    badge: '03 / EDGE AI & LLMS',
    title: 'TFLite, CV & Generative AI',
    description:
      'On-device facial recognition, virtual backgrounds, and liveness detection alongside RAG and LLMOps workflows with Python, ChromaDB, and OpenAI.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'hcltech',
    role: 'Senior Technical Specialist',
    company: 'HCLTech',
    period: 'Nov 2026 – Present',
    location: 'Chennai, India',
    current: true,
    summary:
      'Leading mobile architecture, enterprise engineering delivery, and AI-enabled application modernization as Senior Technical Specialist.',
    highlights: [
      'Architect scalable, high-reliability enterprise mobile solutions using Kotlin, Jetpack Compose, and Clean Architecture.',
      'Provide technical leadership across cross-functional engineering squads, code reviews, and architectural governance.',
      'Integrate modern AI capabilities, performance profiling, and resilient engineering practices into production systems.',
    ],
    stack: ['Kotlin', 'Jetpack Compose', 'Mobile Architecture', 'Edge AI', 'Technical Leadership'],
  },
  {
    id: 'guardian',
    role: 'Senior Lead Engineer',
    company: 'Guardian Life',
    period: 'Sep 2025 – Oct 2026',
    location: 'Chennai, India · Hybrid',
    current: false,
    summary:
      'Driving enterprise mobile architecture, engineering governance, and performance optimization for Guardian’s flagship mobile initiatives.',
    highlights: [
      'Mobile Architecture: Drive the technical vision and architectural roadmap using Kotlin, Jetpack Compose, MVI, and Clean Architecture.',
      'Engineering Governance: Lead technical reviews, establish coding standards, and enforce modularization, unit testing, and maintainability.',
      'Team Leadership & Mentorship: Guide and mentor cross-functional engineering teams, fostering technical excellence.',
      'Performance Optimization: Direct profiling, memory leak detection, and stability improvements for zero-downtime reliability.',
      'Strategic Collaboration: Partner with product, UX, and backend architects to translate enterprise requirements into scalable solutions.',
    ],
    stack: ['Kotlin', 'Jetpack Compose', 'MVI', 'Clean Architecture', 'Performance Profiling'],
    appLink: {
      label: 'Guardian on Google Play',
      url: 'https://play.google.com/store/apps/details?id=com.glic.group.ga.mobile&hl=en_US',
    },
  },
  {
    id: 'ayla-lead',
    role: 'Lead Android Developer',
    company: 'Ayla Networks',
    period: 'Aug 2023 – Aug 2025',
    location: 'Bengaluru, India · Hybrid',
    summary:
      'Led a team pioneering IoT solutions, architecting scalable Android apps with Kotlin and optimizing connected-device experiences.',
    highlights: [
      'Guided a team in pioneering cutting-edge IoT mobile solutions and smart-home ecosystems.',
      'Architected and developed robust, scalable mobile applications using Kotlin.',
      'Optimized IoT device connectivity, BLE provisioning, and real-time data management.',
      'Translated customer needs into tangible, reliable technical solutions.',
    ],
    stack: ['Kotlin', 'IoT / BLE', 'Android', 'Clean Architecture', 'Technical Leadership'],
    appLink: {
      label: 'Napoleon Home on Google Play',
      url: 'https://play.google.com/store/apps/details?id=com.napoleon.connected&hl=en_US',
    },
  },
  {
    id: 'ayla-sde3',
    role: 'Software Development Engineer III',
    company: 'Ayla Networks (via Cloud Collab Technologies)',
    period: 'Nov 2022 – Aug 2023',
    location: 'Bengaluru, India',
    summary:
      'Built mobile apps for IoT devices using Android and Kotlin, integrating smart-device functionalities and optimizing connectivity.',
    highlights: [
      'Developed mobile applications for IoT devices using Android and Kotlin.',
      'Partnered with customers to translate product needs into technical implementations.',
      'Integrated IoT device provisioning, telemetry, and control features into mobile apps.',
      'Optimized device connectivity and state synchronization across mobile and cloud.',
    ],
    stack: ['Kotlin', 'Android SDK', 'IoT', 'BLE', 'REST APIs'],
  },
  {
    id: 'vectone',
    role: 'Senior Software Engineer',
    company: 'Worktual (Formerly Vectone)',
    period: 'Feb 2021 – Nov 2022',
    location: 'India · On-site',
    summary:
      'Led a team of 10+ developers building high-performance chat and video apps powered by WebRTC, XMPP, Socket.IO, and on-device AI.',
    highlights: [
      'Engineered high-performance chat and video calling applications using XMPP, Socket.IO, and WebRTC.',
      'Optimized latency and responsiveness across real-time audio/video communication features.',
      'Developed AI-powered virtual backgrounds for video calls using TensorFlow and ML Kit.',
      'Built a real-time collaborative whiteboard with Socket.IO for interactive sessions.',
      'Led a team of 10+ developers and established scalable architecture and coding standards.',
    ],
    stack: ['WebRTC', 'XMPP', 'Socket.IO', 'TensorFlow', 'ML Kit', 'VoIP'],
    appLink: {
      label: 'Worktual on Google Play',
      url: 'https://play.google.com/store/apps/details?id=com.worktual.app&hl=en_IN',
    },
  },
  {
    id: 'infitech',
    role: 'Senior Software Engineer',
    company: 'Infitech Solutions Ltd',
    period: 'Nov 2018 – Jan 2021',
    location: 'Chennai, India',
    summary:
      'Led end-to-end delivery of computer vision and IoT products including facial recognition, ALPR, and indoor mapping.',
    highlights: [
      'Led the full lifecycle for facial recognition, ALPR, indoor maps, and IoT projects.',
      'Managed requirements gathering, wireframing, UX design, and database architecture.',
      'Maintained strict coding standards and collaborated with cross-functional teams.',
    ],
    stack: ['Facial Recognition', 'ALPR', 'BLE Indoor Maps', 'Android', 'NDK'],
  },
  {
    id: 'anubavam',
    role: 'Software Engineer',
    company: 'Anubavam LLC',
    period: 'Sep 2016 – Dec 2017',
    location: 'Chennai, India · On-site',
    summary:
      'Built a cutting-edge Learning Management System (LMS) and a resilient healthcare product designed for low-network regions.',
    highlights: [
      'Collaborated from concept to deployment on a full-featured LMS mobile platform.',
      'Redesigned and optimized core application architecture to improve scalability and reduce response time.',
      'Developed features for a healthcare product tailored to low-network environments with secure data handling.',
    ],
    stack: ['Android', 'Java', 'Offline Sync', 'REST APIs', 'SQLite'],
    appLink: {
      label: 'Creatrix Campus on Google Play',
      url: 'https://play.google.com/store/apps/details?id=com.anubavam.creatrixcampus',
    },
  },
  {
    id: 'gingerbox',
    role: 'Software Development Engineer',
    company: 'Gingerbox Mobility Pvt Ltd',
    period: 'Feb 2016 – Aug 2016',
    location: 'Chennai, India',
    summary:
      'Led mobile engineering for IoT solutions, an offline-capable meditation app, and a live vehicle tracking platform.',
    highlights: [
      'Led a team of engineers developing connected IoT and mobility solutions.',
      'Built a meditation app with offline support using SMS and GCM technologies.',
      'Led end-to-end development of a live vehicle tracking application.',
    ],
    stack: ['Android', 'IoT', 'GPS Tracking', 'GCM / SMS', 'Java'],
  },
  {
    id: 'valleypoint',
    role: 'Software Engineer',
    company: 'Valley Point Technologies',
    period: 'Dec 2013 – Jan 2016',
    location: 'Chennai, India · On-site',
    summary:
      'Developed Android, cross-platform, and web applications with a focus on APIs, UI craft, and accessibility.',
    highlights: [
      'Built applications across Android, cross-platform, and Microsoft mobile ecosystems.',
      'Created engaging web interfaces using HTML, CSS, and JavaScript.',
      'Developed REST APIs and leveraged .NET to implement text-to-speech accessibility.',
    ],
    stack: ['Android', 'Java', 'HTML/CSS/JS', '.NET TTS', 'REST APIs'],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'claude-code-action',
    title: 'Claude Academy: Claude Code in action',
    issuer: 'Anthropic',
    issued: 'Nov 2026',
    category: 'AI & LLM',
    credentialId: '8c452abda3028f7e71c3126248d1d46c',
    credentialUrl: 'https://academy.claude.com/verify/8c452abda3028f7e71c3126248d1d46c',
  },
  {
    id: 'claude-code-101',
    title: 'Claude Academy: Claude Code 101',
    issuer: 'Anthropic',
    issued: 'Nov 2026',
    category: 'AI & LLM',
    credentialId: '097cefc294e17125797f4c96ed775da2',
    credentialUrl: 'https://academy.claude.com/verify/097cefc294e17125797f4c96ed775da2',
  },
  {
    id: 'ios-17',
    title: 'Building Your First iOS 17 App',
    issuer: 'LinkedIn',
    issued: 'Sep 2026',
    category: 'Kotlin & Mobile',
    credentialUrl: 'https://www.linkedin.com/learning/certificates/605ba20644f3bfd99392decd128dde267c069bd1476baab4c4a7d9bdb14957f3/',
    skills: ['iOS Development'],
  },
  {
    id: 'kotlin-pro-jetbrains',
    title: 'Kotlin Professional Certificate by JetBrains',
    issuer: 'JetBrains',
    issued: 'Aug 2026',
    category: 'Kotlin & Mobile',
    credentialUrl: 'https://www.linkedin.com/learning/certificates/9a577d4fa5f1607cc06cc5b38877010f78eabe78213f28b0a874be42ca1720f3/',
    skills: ['Kotlin', 'Cross-platform Development'],
  },
  {
    id: 'ktor-kmp-compose',
    title: 'Exploring Ktor with Kotlin Multiplatform and Compose',
    issuer: 'LinkedIn',
    issued: 'Aug 2026',
    category: 'Kotlin & Mobile',
    credentialUrl: 'https://www.linkedin.com/learning/certificates/a6c765fb68b5e492966c19a442647fe25ac7e948ebda484b02e5c37bf08cee7d/',
    skills: ['Ktor', 'KMP'],
  },
  {
    id: 'kmp-dev',
    title: 'Kotlin Multiplatform Development',
    issuer: 'LinkedIn',
    issued: 'Aug 2026',
    category: 'Kotlin & Mobile',
    credentialUrl: 'https://www.linkedin.com/learning/certificates/1a86ca99ab9efe5801e44f95d3b09c834858f32de105ae662203ed63825b3190/',
    skills: ['Cross-platform Development', 'Kotlin'],
  },
  {
    id: 'kotlin-oop-async',
    title: 'Kotlin Essential Training: Object-Oriented and Async Code',
    issuer: 'LinkedIn',
    issued: 'Jul 2026',
    category: 'Kotlin & Mobile',
    credentialUrl: 'https://www.linkedin.com/learning/certificates/784cf011f14bbfa235c097224b33555588e426436e9b922069af01e04d3c0e18/',
    skills: ['Kotlin'],
  },
  {
    id: 'kotlin-functions',
    title: 'Kotlin Essential Training: Functions, Collections, and I/O',
    issuer: 'LinkedIn',
    issued: 'Jul 2026',
    category: 'Kotlin & Mobile',
    credentialUrl: 'https://www.linkedin.com/learning/certificates/5e7a9cd1f8417213d15d4066ff4a9e5a18cb43c73396aaef55938743ad56939c/',
    skills: ['Kotlin'],
  },
  {
    id: 'genai-llmops',
    title: 'Generative AI and LLMOps: Building Blocks and Applications',
    issuer: 'LinkedIn',
    issued: 'Nov 2025',
    category: 'AI & LLM',
    credentialUrl: 'https://www.linkedin.com/learning/certificates/b0e709711892504e6be66cd0a78e555522a85738039109fdc9822cc09fe10d75/',
    skills: ['LLMOps'],
  },
  {
    id: 'amplify-critical-thinking-genai',
    title: 'Amplify Your Critical Thinking with Generative AI',
    issuer: 'LinkedIn',
    issued: 'Nov 2025',
    category: 'AI & LLM',
    credentialUrl: 'https://www.linkedin.com/learning/certificates/fcf15259d530044191db6ad6d3a76540dc9ccd172802931b7cd4be83c38127a4/',
    skills: ['Generative AI', 'Critical Thinking'],
  },
  {
    id: 'prompt-engineering',
    title: 'Introduction to Prompt Engineering for Generative AI',
    issuer: 'LinkedIn',
    issued: 'Nov 2025',
    category: 'AI & LLM',
    credentialUrl: 'https://www.linkedin.com/learning/certificates/1a0392ec9884d1a30e6178ee1942c81a891a1430d37a44d11fabc208b0cc108c/',
    skills: ['Prompt Engineering'],
  },
  {
    id: 'genai-working-llms',
    title: 'Generative AI: Working with Large Language Models',
    issuer: 'LinkedIn',
    issued: 'Nov 2025',
    category: 'AI & LLM',
    credentialUrl: 'https://www.linkedin.com/learning/certificates/0530e9e700f2e99be4af93bce44943336241fc34a88226f4edac45465f9f6142/',
    skills: ['Transformer Models', 'Generative AI'],
  },
  {
    id: 'llm-foundations',
    title: 'LLM Foundations: Building Effective Applications for Enterprises',
    issuer: 'LinkedIn',
    issued: 'Nov 2025',
    category: 'AI & LLM',
    credentialUrl: 'https://www.linkedin.com/learning/certificates/4f55f164b6cb75032e6e808fb3e5140ea335542041446489c3ec806bebcd93cc/',
    skills: ['Large Language Models', 'Enterprise Software'],
  },
  {
    id: 'intro-ai',
    title: 'Introduction to Artificial Intelligence',
    issuer: 'LinkedIn',
    issued: 'Oct 2025',
    category: 'AI & LLM',
    credentialUrl: 'https://www.linkedin.com/learning/certificates/2d3e3dc1569b88d8e76959a555b47791fac6c15b71ad69be86d0e8f1088b6818/?u=123151652',
    skills: ['AI Literacy', 'Artificial Intelligence'],
  },
  {
    id: 'android-compose-kotlin',
    title: 'Android Compose with Kotlin',
    issuer: 'LinkedIn',
    issued: 'Oct 2025',
    category: 'Kotlin & Mobile',
    credentialUrl: 'https://www.linkedin.com/learning/certificates/a10461dfff1f4da549039b368918ae3f0dc891f10e3c1ebef3d21f50d3460b8c/',
    skills: ['Kotlin', 'Jetpack Compose'],
  },
  {
    id: 'best-of-next-23',
    title: "Best of Next '23",
    issuer: 'Google Cloud Asia Pacific',
    issued: 'Oct 2023',
    category: 'Cloud & Core',
    credentialId: '84244061',
    credentialUrl: 'https://www.credential.net/a3f5c32a-9f70-4313-92f6-6948fc747535',
  },
  {
    id: 'python-basic',
    title: 'Python (Basic) Certificate',
    issuer: 'HackerRank',
    issued: 'Aug 2023',
    category: 'Cloud & Core',
    credentialUrl: 'https://www.hackerrank.com/certificates/83993192f19a',
    skills: ['Python'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'raniva',
    name: 'Raniva',
    tagline: 'Private On-Device Voice AI · Android & iOS',
    description:
      'Offline AI voice companion across 13 languages that runs directly on-device with zero accounts, zero sign-ups, and complete privacy.',
    category: 'AI & CV',
    language: 'Android & iOS · On-Device AI',
    liveUrl: 'https://raniva.app/',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.raniva.companion',
    appStoreUrl: 'https://apps.apple.com/app/raniva-ai-voice-companion/id6841087037',
    tags: ['On-Device AI', '13 Languages', 'Offline', 'Android', 'iOS'],
  },
  {
    id: 'zero-cut',
    name: 'Zero-Cut',
    tagline: 'Teleprompter, Virtual Backdrops & Video Studio · Android',
    description:
      'Plan scenes, present with virtual backdrops and a built-in teleprompter, and record one-take videos with pause-and-resume control and MP4 export.',
    category: 'Shipped Apps',
    language: 'Android',
    liveUrl: 'https://www.zero-cut.app/',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.sudhakar.zerocut',
    tags: ['Teleprompter', 'Virtual Backdrops', 'MP4 Export', 'Android'],
  },
  {
    id: 'drikastro',
    name: 'DrikAstro',
    tagline: 'Multilingual Vedic Astrology Companion · Web & Android',
    description:
      'Explore Vedic birth charts, daily Panchangam, planetary timings, and horoscopes across web and Android.',
    category: 'Shipped Apps',
    language: 'Web & Android',
    liveUrl: 'https://drik-astro.in/',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.thirukanitham.jyotish_app',
    tags: ['Vedic Astrology', 'Panchangam', 'Web', 'Android'],
  },
  {
    id: 'momentum',
    name: 'Momentum',
    tagline: 'Daily Habit Loops & Focus Timers · Android & iOS',
    description:
      'Build habits without streak anxiety using cue-routine-reward loops, 2-minute fallback floors, focus timers, and local-first privacy on Android & iOS.',
    category: 'Shipped Apps',
    language: 'Android & iOS',
    liveUrl: 'https://momentum-8d536.web.app/',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.techgimmicks.momentumhabits',
    appStoreUrl: 'https://apps.apple.com/us/app/momentum-daily-habit-loops/id6841122917',
    tags: ['Habit Loops', 'Focus Timers', 'Android', 'iOS'],
  },
  {
    id: 'kinetic',
    name: 'Kinetic',
    tagline: 'Workout & Food Log · Android & iOS',
    description:
      'Track home and gym workouts, log sets and reps, and keep a food diary with estimated calories and macros across Android & iOS.',
    category: 'Shipped Apps',
    language: 'Android & iOS',
    liveUrl: 'https://kinetic-app.in/',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.kinetic.app',
    appStoreUrl: 'https://apps.apple.com/us/app/kinetic-workout-food-log/id6835789819',
    tags: ['Fitness', 'Food Diary', 'Android', 'iOS'],
  },
  {
    id: 'pulseclock',
    name: 'PulseClock',
    tagline: 'HIIT & Athlete Workout Timer · Android & iOS',
    description:
      'Run HIIT, Tabata, EMOM, boxing, and CrossFit sessions with custom routine builders, live round counters, and voice coaching on Android & iOS.',
    category: 'Shipped Apps',
    language: 'Android & iOS',
    liveUrl: 'https://pulseclock.web.app/',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.fourwings.gymclock',
    appStoreUrl: 'https://apps.apple.com/us/app/pulseclock-hiit-workout-timer/id6837710492',
    tags: ['HIIT & Tabata', 'Voice Coaching', 'Android', 'iOS'],
  },
  {
    id: 'carrom-circle',
    name: 'Carrom Circle',
    tagline: 'Multiplayer Carrom Board Game · Android',
    description:
      'Play carrom with friends in private multiplayer rooms or practice against the computer on Android.',
    category: 'Shipped Apps',
    language: 'Android',
    liveUrl: 'https://carrom-circle.129-225-113-132.sslip.io/',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.techgimmicks.carromcircle',
    tags: ['Multiplayer', 'Private Rooms', 'Board Game', 'Android'],
  },
  {
    id: 'status-vault',
    name: 'Status Vault',
    tagline: 'Status Photo & Video Saver · Android',
    description:
      'Preview, save, and share status photos and videos with a built-in media player and direct gallery access.',
    category: 'Shipped Apps',
    language: 'Android',
    liveUrl: 'https://status-vault-3cd55.web.app/',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.techgimmicks.statusvault',
    tags: ['Media Player', 'Gallery Access', 'Android'],
  },
  {
    id: 'openweather',
    name: 'OpenWeather',
    tagline: 'Clean Weather & 5-Day Outlook · Android',
    description:
      'Check current conditions, five-day outlook, wind, humidity, rain details, and weather widgets on Android.',
    category: 'Shipped Apps',
    language: 'Android',
    liveUrl: 'https://openweather-18c30.web.app/',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.sudhakar.openweather',
    tags: ['Weather Widgets', '5-Day Outlook', 'Android'],
  },
  {
    id: 'meetmind',
    name: 'MeetMind',
    tagline: 'AI-Powered Meeting Assistant & RAG Engine',
    description:
      'Streamlit-based Retrieval-Augmented Generation (RAG) app for audio transcription, vector-based retrieval (ChromaDB + sentence-transformers), TfidfVectorizer similarity search, and automated meeting minutes.',
    category: 'AI & CV',
    language: 'Python',
    repoUrl: 'https://github.com/sudhakar-r08/MeetMind',
    liveUrl: 'https://meetmind.streamlit.app/',
    tags: ['Python', 'RAG', 'ChromaDB', 'Streamlit', 'OpenAI API'],
  },
  {
    id: 'ios-for-android-devs',
    name: 'ios-for-android-devs',
    tagline: 'Kotlin / Compose → Swift 6 / SwiftUI Guide',
    description:
      'Structured, deep-dive transition repository mapping modern Android concepts (Kotlin, Coroutines, Jetpack Compose, MVVM) directly to Swift 6 and SwiftUI.',
    category: 'iOS',
    language: 'Swift',
    stars: 1,
    repoUrl: 'https://github.com/sudhakar-r08/ios-for-android-devs',
    tags: ['Swift 6', 'SwiftUI', 'Kotlin', 'Compose', 'Architecture'],
  },
  {
    id: 'liveness-detection',
    name: 'liveness_detection',
    tagline: 'Real-Time Anti-Spoofing Face Liveness',
    description:
      'Computer vision and deep learning pipeline that distinguishes live human faces from spoofed photos, videos, or masks in real time.',
    category: 'AI & CV',
    language: 'Python',
    stars: 1,
    repoUrl: 'https://github.com/sudhakar-r08/liveness_detection',
    tags: ['Computer Vision', 'Deep Learning', 'Python', 'Anti-Spoofing'],
  },
  {
    id: 'circular-seekbar',
    name: 'circular_seekbar',
    tagline: 'Customizable Kotlin Circular SeekBar',
    description:
      'Lightweight, customizable Android SeekBar library supporting full circles, semi-circles, and custom arcs for media, volume, and IoT controls.',
    category: 'Android / KMP',
    language: 'Kotlin',
    repoUrl: 'https://github.com/sudhakar-r08/circular_seekbar',
    tags: ['Kotlin', 'Custom View', 'Android UI', 'Library'],
  },
  {
    id: 'video-photo-camera',
    name: 'VideoAndPhotoCamera',
    tagline: 'WhatsApp-Style Android Camera Experience',
    description:
      'Custom Android camera implementation replicating fluid tap-for-photo and hold-for-video capture gestures with hardware optimization.',
    category: 'Android / KMP',
    language: 'Java',
    stars: 2,
    repoUrl: 'https://github.com/sudhakar-r08/VideoAndPhotoCamera',
    tags: ['Java', 'Camera API', 'Media', 'Android'],
  },
  {
    id: 'compose-multiplatform',
    name: 'composemultiplatformmobile',
    tagline: 'Compose Multiplatform Mobile Starter',
    description:
      'Cross-platform mobile architecture sample sharing UI and business logic across Android and iOS using Kotlin Multiplatform and Compose.',
    category: 'Android / KMP',
    language: 'Kotlin',
    repoUrl: 'https://github.com/sudhakar-r08/composemultiplatformmobile',
    tags: ['KMP', 'Compose Multiplatform', 'Kotlin', 'Cross-Platform'],
  },
  {
    id: 'android-sample',
    name: 'AndroidSampleProject',
    tagline: 'Modern Android Reference Architecture',
    description:
      'Reference implementation showcasing Clean Architecture, MVVM, Coroutines/Flows, Room, and modern Android Jetpack best practices.',
    category: 'Android / KMP',
    language: 'Kotlin',
    repoUrl: 'https://github.com/sudhakar-r08/AndroidSampleProject',
    tags: ['Kotlin', 'Clean Architecture', 'MVVM', 'Jetpack'],
  },
  {
    id: 'job-hunt-tracker',
    name: 'job-hunt-tracker',
    tagline: 'Lightweight Application Pipeline Tracker',
    description:
      'Clean, self-contained HTML/JS utility for organizing job applications, interview stages, and follow-ups.',
    category: 'Web',
    language: 'HTML',
    repoUrl: 'https://github.com/sudhakar-r08/job-hunt-tracker',
    tags: ['HTML', 'JavaScript', 'Productivity'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Mobile & Architecture',
    subtitle: 'Primary stack across 12+ years of production apps',
    skills: [
      'Kotlin',
      'Java',
      'Jetpack Compose',
      'Kotlin Multiplatform (KMP)',
      'Ktor',
      'Swift 6 / SwiftUI',
      'MVVM / MVI / MVP',
      'Clean Architecture',
      'Android NDK',
      'Coroutines / Dagger / Room',
      'Android Jetpack & Data Binding',
      'Figma & Mobile UI Design',
    ],
  },
  {
    title: 'Real-Time, IoT & Connectivity',
    subtitle: 'Low-latency media, hardware & messaging',
    skills: [
      'WebRTC',
      'Mobile VoIP',
      'XMPP (Smack)',
      'Socket.IO',
      'Bluetooth Low Energy (BLE)',
      'Internet of Things (IoT)',
      'Indoor Pathfinding',
      'Video Conferencing',
      'Offline-First Sync',
    ],
  },
  {
    title: 'Edge AI, LLMs & Engineering',
    subtitle: 'On-device ML, RAG systems & engineering management',
    skills: [
      'TensorFlow Lite & ML Kit',
      'Facial Recognition & Liveness',
      'RAG & ChromaDB',
      'LLMOps & Prompt Engineering',
      'Transformers & NLP',
      'Python / Flask / Streamlit',
      'Node.js / SQL / C# (.NET)',
      'Application Security & Debugging',
      'Technical Leadership & Mentoring (30+)',
    ],
  },
];
