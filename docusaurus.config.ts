import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import guideIndex from './guide-index';

const config: Config = {
  title: 'AcornBids Help Center',
  tagline: 'Step-by-step guides to finding, checking and tracking government opportunities.',
  favicon: 'img/logo.svg',
  future: {v4: true},
  url: 'https://docs.acornbids.com',
  baseUrl: '/',
  organizationName: 'Charles-AcornBids',
  projectName: 'acornbids-docs',
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  plugins: [guideIndex],
  presets: [
    [
      'classic',
      {
        docs: {sidebarPath: './sidebars.ts'},
        blog: false,
        theme: {customCss: './src/css/custom.css'},
      } satisfies Preset.Options,
    ],
  ],
  themeConfig: {
    image: 'img/acornbids-social-card.svg',
    colorMode: {respectPrefersColorScheme: true},
    navbar: {
      title: 'Help Center',
      logo: {alt: 'AcornBids', src: 'img/wordmark-color.svg', srcDark: 'img/wordmark-white.svg'},
      items: [
        {type: 'search', position: 'right'},
        {to: '/#guides', label: 'All guides', position: 'right'},
        {to: '/docs/troubleshooting', label: 'Troubleshooting', position: 'right'},
        {
          href: 'https://app.acornbids.com',
          label: 'Open AcornBids',
          position: 'right',
          className: 'navbar__item--app-link',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Learn AcornBids',
          items: [
            {label: 'Your first search', to: '/docs/getting-started'},
            {label: 'Question examples', to: '/docs/question-examples'},
            {label: 'All guides', to: '/#guides'},
          ],
        },
        {
          title: 'Get help',
          items: [
            {label: 'Troubleshooting', to: '/docs/troubleshooting'},
            {label: 'Sign-in help', to: '/docs/access'},
            {label: 'Email support', href: 'mailto:support@acornbids.com'},
          ],
        },
        {
          title: 'AcornBids',
          items: [
            {label: 'Open AcornBids', href: 'https://app.acornbids.com'},
            {label: 'AcornBids website', href: 'https://acornbids.com'},
            {label: 'Help center updates', to: '/docs/release-notes'},
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} AcornBids`,
    },
  } satisfies Preset.ThemeConfig,
};
export default config;
