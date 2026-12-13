import { useEffect, useState } from 'react';
import { api } from '../api.js';
import IncidentForm, { SEVERITIES } from './IncidentForm.jsx';

const STATUSES = ['Open', 'In Progress', 'Resolved'];
const NEXT = { Open: ['In Progress'], 'In Progress': ['Open', 'Resolved'], Resolved: ['Open'] };

export default function Board() {
  const [incidents, setIncidents] = useState([]);
  const [filter, setFilter] = useState({ status: '', severity: '' });
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function load() {
    try {
      setIncidents(await api('/incidents'));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => { load(); }, []);

  // Runs a change, reloads the list and reports whether it worked
  async function run(path, options) {
    setError('');
    try {
      await api(path, options);
      await load();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  const shown = incidents.filter((i) =>
    (!filter.status || i.status === filter.status) &&
    (!filter.severity || i.severity === filter.severity));

  const select = (key, label, values) => (
    <select aria-label={label} value={filter[key]}
      onChange={(e) => setFilter({ ...filter, [key]: e.target.value })}>
      <option value="">{label}</option>
      {values.map((v) => <option key={v}>{v}</option>)}
    </select>
  );

  return (
    <>
      <IncidentForm onSave={(body) => run('/incidents', { method: 'POST', body })} />
      {error && <p role="alert">{error}</p>}
      <p>{STATUSES.map((s) => `${s}: ${incidents.filter((i) => i.status === s).length}`).join(', ')}</p>
      <div className="row">
        {select('status', 'All statuses', STATUSES)}
        {select('severity', 'All severities', SEVERITIES)}
      </div>
      {loading && <p>Loading incidents</p>}
      {!loading && !shown.length && <p>No incidents to show.</p>}
      {shown.map((i) => editing === i._id ? (
        <IncidentForm key={i._id} incident={i} onCancel={() => setEditing(null)}
          onSave={async (body) => {
            const ok = await run(`/incidents/${i._id}`, { method: 'PATCH', body });
            if (ok) setEditing(null);
            return ok;
          }} />
      ) : (
        <article key={i._id} className={`panel ${i.severity}`}>
          <h2>{i.title}</h2>
          <p>{i.severity} severity, {i.service}. {i.status}. Assigned to {i.assignee || 'nobody'}.</p>
          {i.description && <p>{i.description}</p>}
          <div className="row">
            {NEXT[i.status].map((status) => (
              <button key={status}
                onClick={() => run(`/incidents/${i._id}`, { method: 'PATCH', body: { status } })}>
                Move to {status}
              </button>
            ))}
            <button onClick={() => setEditing(i._id)}>Edit</button>
            <button onClick={() => window.confirm('Delete this incident?') &&
              run(`/incidents/${i._id}`, { method: 'DELETE' })}>Delete</button>
          </div>
        </article>
      ))}
    </>
  );
}
