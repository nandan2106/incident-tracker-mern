export const SEVERITIES = ['Low', 'Medium', 'High', 'Critical'];

export default function IncidentForm({ incident = {}, onSave, onCancel }) {
  async function submit(event) {
    event.preventDefault();
    const form = event.target;
    const saved = await onSave(Object.fromEntries(new FormData(form)));
    if (saved) form.reset();
  }

  return (
    <form className="panel" onSubmit={submit}>
      <input name="title" placeholder="What is wrong?" defaultValue={incident.title} maxLength={120} required />
      <input name="service" placeholder="Affected service" defaultValue={incident.service} maxLength={60} required />
      <select name="severity" aria-label="Severity" defaultValue={incident.severity || 'Medium'}>
        {SEVERITIES.map((s) => <option key={s}>{s}</option>)}
      </select>
      <input name="assignee" placeholder="Assignee" defaultValue={incident.assignee} maxLength={60} />
      <textarea name="description" placeholder="Details" defaultValue={incident.description} maxLength={2000} />
      <button>{incident._id ? 'Save changes' : 'Report incident'}</button>
      {onCancel && <button type="button" onClick={onCancel}>Cancel</button>}
    </form>
  );
}
