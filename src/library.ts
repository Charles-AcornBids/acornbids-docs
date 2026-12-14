// The sidebar, guide directory, and search share this order.
export const topics = [
  {
    label: 'Getting started',
    icon: 'compass',
    items: ['getting-started', 'first-search-example', 'first-week-checklist'],
  },
  {
    label: 'Finding opportunities',
    icon: 'search',
    items: ['saved-searches', 'classic-filters', 'opportunities', 'results'],
  },
  {
    label: 'Questions & answers',
    icon: 'message',
    items: ['questions-and-answers', 'question-examples', 'question-filters', 'reviewing-answers'],
  },
  {
    label: 'Tracking bids',
    icon: 'briefcase',
    items: ['alerts', 'bookmarks', 'qualification-workflow', 'pipeline', 'custom-opportunities'],
  },
  {label: 'Market research', icon: 'chart', items: ['market-research', 'contractor-intel']},
  {
    label: 'Workspace & support',
    icon: 'users',
    items: ['access', 'team-and-account', 'billing', 'troubleshooting', 'release-notes'],
  },
] as const;

export type Guide = {
  id: string;
  title: string;
  description: string;
  body: string;
};

export type GuideIndex = {
  guides: Guide[];
  pictures: Record<string, {width: number; height: number}>;
};
