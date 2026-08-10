import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {
  helpSidebar: [
    'getting-started',
    {
      type: 'category',
      label: 'Find opportunities',
      items: ['opportunities', 'saved-searches'],
    },
    {
      type: 'category',
      label: 'Qualify opportunities',
      items: [
        'questions-and-answers',
        'question-filters',
        'reviewing-answers',
        'qualification-workflow',
      ],
    },
    {
      type: 'category',
      label: 'Stay organized',
      items: ['alerts', 'bookmarks', 'custom-opportunities'],
    },
  ],
};

export default sidebars;
