export const scholars = [
  {
    slug: 'claire-kim',
    name: 'Claire Kim',
    category: 'Civic Leadership',
    role: 'Student Ex Officio Commissioner',
    organization: 'City of Glendale',
    photo: '/images/scholars/claire-kim.jpg',
    photoAlt: 'Claire Kim in the Glendale City Council chambers',
    photoWidth: 1254,
    photoHeight: 1254,
    summary: 'Claire brings a student perspective to Glendale’s Parks, Recreation & Community Services Commission.',
    bio: 'Claire brings a student perspective to local government through her service on Glendale’s Parks, Recreation & Community Services Commission. She contributes to discussions on recreation, human services, workforce programs, and the planning and care of public parks, recreation facilities, and open spaces.',
    milestones: [
      {
        date: '2026-09-21',
        dateLabel: 'September 21, 2026',
        title: 'Appointed Student Ex Officio Commissioner',
        description: 'Glendale’s commission approved Claire’s appointment at its September meeting. Student commissioners take part in discussions as non-voting members of a body that advises the City Council and the Community Services & Parks Department.',
        links: [
          {
            kind: 'video',
            label: 'Watch the City’s appointment discussion',
            url: 'https://www.youtube.com/watch?v=uoWDk6Solzc&t=528s',
            source: 'YouTube · MyGlendale',
            thumbnail: '/images/scholars/glendale-commission-meeting.jpg',
          },
          {
            kind: 'webpage',
            label: 'Visit Glendale’s commission page',
            url: 'https://www.glendaleca.gov/government/departments/city-clerk/boards-and-commissions/parks-recreation-community-services-commission',
            source: 'City of Glendale · Official website',
            previewTitle: 'Parks, Recreation & Community Services Commission',
          },
        ],
      },
    ],
  },
  {
    slug: 'brandon-baek',
    name: 'Brandon Baek',
    category: 'AI Research & Civic Technology',
    role: 'Student researcher',
    organization: 'Creator of GovRoute',
    photo: '/images/scholars/brandon-baek.jpg',
    photoAlt: 'Brandon Baek beside his Beyond the Stars research poster',
    photoWidth: 1031,
    photoHeight: 588,
    thumbnailPosition: '4% 42%',
    photoCaption: 'Presenting at The Coding School’s symposium at Columbia University, 2025',
    portfolio: 'https://brandonbaek.com/',
    summary: 'Brandon researches efficient and fair AI and builds tools that help people navigate government services.',
    bio: 'Brandon is a Korean-American student researcher who explores how AI can work with less data or computation while serving different groups fairly. He also builds civic tools and founded HumanityOverAI to make AI ethics easier to understand.',
    milestones: [],
    projects: [
      {
        label: 'Research · November 2026',
        title: 'ExactPHQ',
        description: 'First author and poster presenter at the IEEE ICDM Teen Research Symposium. The team used existing survey responses to test whether fewer questions could reproduce the full PHQ-9 threshold result. Publication is pending.',
        links: [{ label: 'Explore the research', url: 'https://brandonbaek.com/#research/exactphq' }],
      },
      {
        label: 'Civic technology · 2026',
        title: 'GovRoute',
        description: 'Built a web app that helps people find government offices and navigate common tasks. GovRoute was named a Congressional App Challenge finalist for California’s 28th district.',
        links: [
          { label: 'Try GovRoute', url: 'https://project-gov-beige.vercel.app/' },
          { label: 'Watch the submission', url: 'https://www.youtube.com/watch?v=dmBtTjTluOs' },
        ],
      },
      {
        label: 'Research · December 2026',
        title: 'RECHECK-ED',
        description: 'First author on a retrospective study of when to schedule a flexible emergency department reassessment. Accepted to the IYRC Winter Conference, with a December 19, 2026 presentation scheduled at UCLA.',
        links: [{ label: 'Explore the research', url: 'https://brandonbaek.com/#research/recheck-ed' }],
      },
      {
        label: 'Research · August 2025',
        title: 'Beyond the Stars',
        description: 'Analyzed writing styles across nearly 50,000 IMDb reviews as the sole author. Presented the project at The Coding School’s research symposium at Columbia University.',
        links: [{ label: 'Explore the research', url: 'https://brandonbaek.com/#research/personas' }],
      },
    ],
  },
];

export type Scholar = (typeof scholars)[number];
