import Link from '@docusaurus/Link';

export default function NotFoundContent() {
  return (
    <main className="container margin-vert--xl">
      <div className="row">
        <div className="col col--6 col--offset-3">
          <h1>We couldn’t find that guide</h1>
          <p>
            Try searching for a task or feature above, or{' '}
            <Link to="/#guides">browse all guides</Link>.
          </p>
          <ul>
            <li>
              <Link to="/docs/getting-started">Create your first search</Link>
            </li>
            <li>
              <Link to="/docs/question-filters">Use question filters</Link>
            </li>
            <li>
              <Link to="/docs/troubleshooting">Troubleshoot a problem</Link>
            </li>
          </ul>
        </div>
      </div>
    </main>
  );
}
