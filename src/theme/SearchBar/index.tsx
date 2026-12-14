import {useEffect, useRef, useState} from 'react';
import {useLocation} from '@docusaurus/router';
import Link from '@docusaurus/Link';
import {usePluginData} from '@docusaurus/useGlobalData';
import type {Guide, GuideIndex} from '../../library';
import Icon from '../../components/Icon';

function search(guides: Guide[], query: string) {
  const terms = query.toLowerCase().match(/[a-z0-9]+/g) ?? [];
  const keywords = terms.filter(
    (word) => !/^(i|my|can|how|do|the|a|an|for|to|in|is|on|what|why|where|acornbids)$/.test(word),
  );
  if (!keywords.length) return guides.slice(0, 5);
  return guides
    .map((guide) => {
      const title = guide.title.toLowerCase() + ' ' + guide.id.replaceAll('-', ' ');
      const intro = guide.description.toLowerCase();
      const phrase = keywords.join(' ');
      const match = title.includes(phrase)
        ? 28
        : intro.includes(phrase)
          ? 11
          : keywords.length > 1 && guide.body.includes(phrase)
            ? 8
            : 0;
      const scores = keywords.map((word) => {
        const term =
          word.length > 4
            ? word.replace(/ies$/, 'y').replace(/ches$/, 'ch').replace(/s$/, '')
            : word;
        return title.includes(term)
          ? 12
          : intro.includes(term)
            ? 5
            : guide.body.includes(term)
              ? 1
              : 0;
      });
      const count = scores.filter(Boolean).length;
      return {
        guide,
        score:
          count < Math.ceil(keywords.length * 0.6)
            ? 0
            : count * 20 + scores.reduce<number>((a, b) => a + b, 0) + match,
      };
    })
    .filter((row) => row.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((row) => row.guide);
}

export default function SearchBar() {
  const {pathname} = useLocation();
  const {guides} = usePluginData('guide-index') as GuideIndex;
  const modal = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const results = search(guides, query);
  const open = () => {
    modal.current?.showModal();
    input.current?.focus();
    input.current?.select();
  };
  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => {
      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === 'k' &&
        !document.querySelector('dialog[open]')
      ) {
        event.preventDefault();
        open();
      }
    };
    window.addEventListener('keydown', shortcut);
    window.addEventListener('search-guides', open);
    return () => {
      window.removeEventListener('keydown', shortcut);
      window.removeEventListener('search-guides', open);
    };
  }, []);

  const close = () => modal.current?.close();
  return (
    <>
      {pathname !== '/' && (
        <button type="button" className="navSearch" onClick={open} aria-label="Search guides">
          <Icon name="search" size={17} />
          <span>Search guides</span>
        </button>
      )}
      <dialog
        ref={modal}
        className="searchDialog"
        aria-label="Search the help center"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="searchField">
          <Icon name="search" size={22} />
          <input
            aria-label="Search guides"
            type="search"
            ref={input}
            value={query}
            placeholder="Search the help center"
            autoComplete="off"
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
              modal.current?.querySelector('.matches')?.scrollTo(0, 0);
            }}
            onKeyDown={(e) => {
              if (!results.length) return;
              if (e.key === 'Enter') {
                e.preventDefault();
                modal.current?.querySelectorAll<HTMLAnchorElement>('.matches a')[active]?.click();
              } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                e.preventDefault();
                const next =
                  (active + (e.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length;
                setActive(next);
                modal.current
                  ?.querySelectorAll('.matches a')
                  [next]?.scrollIntoView({block: 'nearest'});
              }
            }}
          />
          <button type="button" onClick={close} aria-label="Close search">
            <Icon name="close" />
          </button>
        </div>
        <div className="matches">
          <div aria-live="polite">
            {query.trim()
              ? results.length + (results.length === 1 ? ' guide' : ' guides')
              : 'Suggested guides'}
          </div>
          {results.map(({id, title, description}, i) => (
            <Link
              key={id}
              to={'/docs/' + id}
              className={i === active ? 'highlight' : ''}
              onClick={close}
              onFocus={() => setActive(i)}
              onMouseMove={() => setActive(i)}
            >
              <Icon name="book" size={18} />
              <span>
                <strong>{title}</strong>
                {description}
              </span>
            </Link>
          ))}
          {!results.length && (
            <p>
              Try a shorter phrase like “alerts” or “filters”, or{' '}
              <Link to="/docs/troubleshooting" onClick={close}>
                browse common issues
              </Link>
              .
            </p>
          )}
        </div>
      </dialog>
    </>
  );
}
