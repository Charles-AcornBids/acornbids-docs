import Heading from '@theme/Heading';
import {useEffect, useState} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import {usePluginData} from '@docusaurus/useGlobalData';
import {topics, type GuideIndex} from '../library';
import Icon from '../components/Icon';
import styles from './index.module.css';

const featured = [
  {
    id: 'getting-started',
    title: 'Create your first search',
    text: 'Choose what work you want to find and open your first matching notice.',
  },
  {
    id: 'reviewing-answers',
    title: 'Verify an AI answer',
    text: 'Follow a citation to the buyer’s instructions and check what they require.',
  },
  {
    id: 'alerts',
    title: 'Set up email alerts',
    text: 'Get new matches in your inbox and follow changes to a specific notice.',
  },
];

function Preview({id}: {id: string}) {
  return (
    <div aria-hidden="true" className={styles.art} data-guide={id}>
      <div className={styles.panel}>
        {id === 'getting-started' ? (
          <>
            <strong>
              <Icon name="search" size={18} /> Opportunities
            </strong>
            <div className={styles.row}>
              <span>Saved searches</span>
              <b>
                <Icon name="plus" size={14} /> Add Search
              </b>
            </div>
            <div className={styles.line}>
              Federal janitorial services <Icon name="chevron" size={15} />
            </div>
            <svg
              className={styles.cursor}
              width="34"
              height="38"
              viewBox="0 0 34 38"
              fill="#173c30"
              stroke="white"
              strokeWidth="2.4"
              strokeLinejoin="round"
            >
              <path d="M3 2 31 17 18 20 12 34Z" />
            </svg>
          </>
        ) : id === 'reviewing-answers' ? (
          <>
            <strong>
              <Icon name="book" size={18} /> Is a site visit required?
            </strong>
            <div className={styles.row}>
              <span className={styles.yes}>
                <Icon name="check" size={15} /> Yes
              </span>{' '}
              <span>1 source</span>
            </div>
            <div className={styles.quote}>
              “All offerors must attend the site visit on December 10…”
            </div>
          </>
        ) : (
          <>
            <strong>
              <Icon name="bell" size={17} /> Search Alerts
            </strong>
            <div className={styles.line}>
              Weekly custodial leads <i />
            </div>
            <div className={styles.frequency}>
              Weekly <Icon name="chevron" size={12} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function Home() {
  const {guides} = usePluginData('guide-index') as GuideIndex;
  const [shortcut, setShortcut] = useState('Ctrl K');
  useEffect(() => {
    if (/Mac|iPhone|iPad/.test(navigator.platform)) setShortcut('⌘ K');
  }, []);
  return (
    <Layout
      title="How to use AcornBids"
      description="Search the AcornBids help center for illustrated guides to saved searches, AI questions, notice alerts, pipeline and contractor research."
    >
      <main className={styles.home}>
        <header className={styles.hero}>
          <div className={styles.intro}>
            <h1>How can we help?</h1>
            <button
              type="button"
              className={styles.search}
              aria-label="Search guides"
              aria-haspopup="dialog"
              onClick={() => window.dispatchEvent(new Event('search-guides'))}
            >
              <Icon name="search" size={24} />
              <span>Search guides, features, and more…</span>
              <kbd>{shortcut}</kbd>
            </button>
            <div className={styles.popular}>
              <span>Popular</span>
              <Link to="/docs/saved-searches">Saved searches</Link>
              <Link to="/docs/question-filters">Question filters</Link>
              <Link to="/docs/pipeline">Pipeline</Link>
            </div>
          </div>
        </header>
        <div className={styles.content}>
          <section aria-labelledby="walkthroughs">
            <div className={styles.heading}>
              <h2 id="walkthroughs">Featured walkthroughs</h2>
              <Link to="#guides">
                All guides <Icon name="arrow" size={17} />
              </Link>
            </div>
            <div className={styles.cards}>
              {featured.map(({id, title, text}) => (
                <Link className={styles.card} key={id} to={'/docs/' + id}>
                  <Preview id={id} />
                  <div className={styles.copy}>
                    <h3>
                      {title} <Icon name="arrow" size={19} />
                    </h3>
                    <p>{text}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
          <section aria-labelledby="guides">
            <Heading as="h2" id="guides">
              Browse by topic
            </Heading>
            <div className={styles.topics}>
              {topics.map(({label, icon, items}) => (
                <div key={label}>
                  <h3>
                    <span>
                      <Icon name={icon} size={21} />
                    </span>
                    {label}
                  </h3>
                  <ul>
                    {items.map((id) => (
                      <li key={id}>
                        <Link to={'/docs/' + id}>{guides.find((g) => g.id === id)?.title}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
          <aside className={styles.help}>
            <h2>Still need help?</h2>
            <Link to="/docs/troubleshooting">
              Troubleshoot a problem <Icon name="arrow" size={17} />
            </Link>
            <a href="mailto:support@acornbids.com">
              Email support <Icon name="diagonal" size={17} />
            </a>
          </aside>
        </div>
      </main>
    </Layout>
  );
}
