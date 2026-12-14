import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';
import {topics} from './src/library';

const sidebars: SidebarsConfig = {
  helpSidebar: topics.map(({label, items}) => ({
    type: 'category' as const,
    label,
    collapsed: false,
    items: [...items],
  })),
};
export default sidebars;
