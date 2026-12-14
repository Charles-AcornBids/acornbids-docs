import {useState} from 'react';
import Icon from './Icon';

export function CopyQuestion({text, type}: {text: string; type: string}) {
  const [status, setStatus] = useState('Copy');
  return (
    <div className="question">
      <div>
        <small>{type}</small>
        <div>{text}</div>
      </div>
      <button
        type="button"
        aria-live="polite"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text);
            setStatus('Copied');
          } catch {
            setStatus('Select the text to copy');
          }
          window.setTimeout(() => setStatus('Copy'), 2200);
        }}
      >
        <Icon name={status === 'Copied' ? 'check' : 'copy'} size={16} /> {status}
      </button>
    </div>
  );
}

const examples = [
  ['Harbor Federal Center', 'Yes', 'Yes'],
  ['North Annex', 'Yes', 'Unknown'],
  ['Visitor center cleaning', 'Yes', 'No'],
  ['Lobby renovation', 'No', 'Yes'],
];

export function FilterPractice() {
  const [scope, setScope] = useState('Yes');
  const [visit, setVisit] = useState('Any answer');
  const matches = examples.filter(
    ([, clean, attend]) =>
      (scope === 'Any answer' || scope === clean) && (visit === 'Any answer' || visit === attend),
  );
  return (
    <section className="practice" aria-label="Try question filters">
      <div className="practiceFields">
        {['Cleaning is the main service', 'Site visit required'].map((label, index) => (
          <label key={label}>
            {label}
            <select
              value={index ? visit : scope}
              onChange={(e) => (index ? setVisit : setScope)(e.target.value)}
            >
              <option>Any answer</option>
              <option>Yes</option>
              <option>No</option>
            </select>
          </label>
        ))}
      </div>
      <div aria-live="polite">
        <strong>{matches.length} of 4 notices match</strong>
        {matches.length ? (
          <table>
            <thead>
              <tr>
                <th>Example notice</th>
                <th>Cleaning</th>
                <th>Visit</th>
              </tr>
            </thead>
            <tbody>
              {matches.map(([name, clean, attend]) => (
                <tr key={name}>
                  <td>{name}</td>
                  <td>{clean}</td>
                  <td>{attend}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>None meet both conditions. Try setting one to Any answer.</p>
        )}
      </div>
      <button
        type="button"
        onClick={() => {
          setScope('Yes');
          setVisit('Any answer');
        }}
      >
        Reset example
      </button>
    </section>
  );
}
