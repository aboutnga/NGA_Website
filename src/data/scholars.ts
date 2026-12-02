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
];

export type Scholar = (typeof scholars)[number];
