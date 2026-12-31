export interface CareerRole {
  company: string;
  companyUrl: string;
  role: string;
  period: string;
  summary: string;
  highlights?: string[];
  current?: boolean;
}

export interface FeaturedItem {
  kind: 'Talk' | 'Press' | 'Podcast' | 'Article';
  title: string;
  venue: string;
  year: string;
  url: string;
  summary: string;
}

export const SITE = {
  name: 'Lars Bergstrom',
  url: 'https://lars.com',
  email: 'lars@lars.com',
  roleHeadline: 'Vice President, Software — Physical AI Business Unit, Arm',
  description:
    'Lars Bergstrom is Vice President, Software, for the Physical AI Business Unit at Arm, focused on bringing AI innovation into robots, vehicles, and industrial systems through great compute, software, tools, and partner ecosystems.',
  portrait: '/images/LarsBergstromPortrait.jpg',
  portraitAlt: 'Portrait of Lars Bergstrom',
  links: {
    linkedin: 'https://www.linkedin.com/in/lars-a-bergstrom/',
    linkedinTransitionPost: 'https://lnkd.in/p/giRrc8rn',
    github: 'https://github.com/larsbergstrom',
    scholar: 'https://scholar.google.com/citations?user=1KzsIM8AAAAJ&hl=en',
    powerlifting: 'https://www.youtube.com/watch?v=55pMHqIOrsc',
  },
} as const;

export const NOW_ITEMS = [
  {
    label: 'Physical AI at Arm',
    text: 'Vice President, Software, for the Physical AI Business Unit — bringing software and AI innovation into robots, vehicles, industrial systems, and new device categories.',
  },
  {
    label: 'Developer Ecosystem',
    text: 'Pairing great compute with the software, tools, communities, and partner ecosystems developers need to build and scale physical-world systems.',
  },
  {
    label: 'Open Source',
    text: 'Former Chair of the Rust Foundation Board of Directors (2023–2025) and long-time advocate for memory-safe systems engineering and developer productivity.',
  },
] as const;

export const CAREER: CareerRole[] = [
  {
    company: 'Arm',
    companyUrl: 'https://www.arm.com/',
    role: 'Vice President, Software — Physical AI Business Unit',
    period: 'Current',
    current: true,
    summary:
      'Leading software, developer tools, and ecosystem enablement to bring AI innovation into the physical world — spanning robotics, vehicles, industrial systems, and virtual SoC prototyping across diverse partner ecosystems.',
    highlights: [
      'Physical AI software & tools',
      'Robotics, vehicles & industrial systems',
      'Partner & developer ecosystems',
    ],
  },
  {
    company: 'Google',
    companyUrl: 'https://source.android.com/',
    role: 'Director of Engineering, Android Platform Tools & Libraries',
    period: 'Previously',
    summary:
      'Led Android modularization alongside core platform programming languages (C++, Rust, Java, and Kotlin), standard libraries, build tooling, and RISC-V ecosystem enablement.',
    highlights: [
      'Rust adoption & memory safety at Android scale',
      'Android modularization (Project Mainline)',
      'Core languages & developer tooling',
    ],
  },
  {
    company: 'Mozilla',
    companyUrl: 'https://www.mozilla.org/',
    role: 'Senior Director of Engineering',
    period: 'Previously',
    summary:
      'Managed engineering teams building Firefox Reality for VR and AR devices, Hubs by Mozilla, and the Servo parallel web browser engine written in Rust.',
    highlights: ['Servo web engine', 'Firefox Reality', 'Hubs by Mozilla'],
  },
  {
    company: 'Microsoft',
    companyUrl: 'https://visualstudio.microsoft.com/',
    role: 'Engineering Manager & Developer, Visual Studio',
    period: '7 years',
    summary:
      'Worked on next-generation software development tools in Redmond, WA, including co-founding and leading the Nautilus incubation team inside Developer Division.',
  },
];

export const FEATURED: FeaturedItem[] = [
  {
    kind: 'Press',
    title: 'Siemens Brings Innexis ANA Virtual SoC Software to Google Cloud for Arm-Based Physical AI',
    venue: 'Siemens / Arm / Google Cloud',
    year: '2026',
    url: 'https://news.siemens.com/en-us/siemens-innexis-google-cloud-arm/',
    summary:
      'Enabling developers to prototype, integrate, and validate software for autonomous vehicles and robotics on virtual Arm-based systems ahead of physical silicon.',
  },
  {
    kind: 'Article',
    title: 'Joining Arm as VP, Software — Physical AI Business Unit',
    venue: 'LinkedIn',
    year: '2026',
    url: 'https://lnkd.in/p/giRrc8rn',
    summary:
      'Why bringing software and AI innovation into robots, vehicles, and industrial systems requires great compute paired with developer tools and ecosystems.',
  },
  {
    kind: 'Talk',
    title: 'Beyond Safety and Speed: How Rust Fuels Team Productivity',
    venue: 'Rust Nation UK',
    year: '2024',
    url: 'https://www.youtube.com/watch?v=QrrH2lcl9ew',
    summary:
      'Data from Android showing how Rust improves engineering velocity, code review efficiency, and long-term maintenance overhead compared to legacy C++.',
  },
  {
    kind: 'Podcast',
    title: 'Rust on Android, Systems Languages, and Scaling Adoption',
    venue: 'Rustacean Station',
    year: '2024',
    url: 'https://rustacean-station.org/episode/lars-bergstrom/',
    summary:
      'Deep dive on deploying Rust across billions of Android devices, training engineers rapidly, and navigating C++ interoperability.',
  },
];

export const EDUCATION = {
  degree: 'Ph.D. in Computer Science',
  school: 'University of Chicago',
  schoolUrl: 'https://www.cs.uchicago.edu/',
  advisor: 'Dr. John Reppy',
  advisorUrl: 'https://people.cs.uchicago.edu/~jhr',
  summary:
    'Studied safe and efficient mutation in functional parallel programming languages. Also built analysis, optimization, runtime, and garbage-collection passes for the Manticore parallel compiler.',
  service:
    'Program committee / reviewer for PADL, HOPA, IFL, ML Workshop, LaME, Haskell, ICFP, PLDI, OOPSLA, DAMP, POPL, and the Journal of Functional Programming (JFP).',
};

export const SHORT_BIOS = {
  oneSentence:
    'Lars Bergstrom is Vice President, Software, for the Physical AI Business Unit at Arm, former Chair of the Rust Foundation Board of Directors, and previously led Android Platform Tools & Libraries at Google and Servo/Mixed Reality teams at Mozilla.',
  oneParagraph:
    'Lars Bergstrom is Vice President, Software, for the Physical AI Business Unit at Arm, pairing compute with the software, tools, and partner ecosystems developers need to bring AI innovation into robots, vehicles, industrial systems, and new device categories. Previously, he was a Director of Engineering at Google leading Android Platform Tools & Libraries (C++, Rust, Java, Kotlin, and modularization) and Chair of the Rust Foundation Board of Directors (2023–2025), Senior Director of Engineering at Mozilla managing Servo, Firefox Reality, and Hubs, and spent seven years at Microsoft in Visual Studio. He holds a Ph.D. in Computer Science from the University of Chicago.',
};
