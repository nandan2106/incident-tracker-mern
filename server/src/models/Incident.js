import mongoose from 'mongoose';

export const SEVERITIES = ['Low', 'Medium', 'High', 'Critical'];
export const STATUSES = ['Open', 'In Progress', 'Resolved'];

// Which statuses each status may move to
const TRANSITIONS = {
  Open: ['In Progress'],
  'In Progress': ['Open', 'Resolved'],
  Resolved: ['Open'],
};
export const canMove = (from, to) => from === to || Boolean(TRANSITIONS[from]?.includes(to));

const incidentSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 120 },
  service: { type: String, required: true, trim: true, maxlength: 60 },
  description: { type: String, trim: true, maxlength: 2000 },
  severity: { type: String, enum: SEVERITIES, default: 'Medium' },
  status: { type: String, enum: STATUSES, default: 'Open' },
  assignee: { type: String, trim: true, maxlength: 60 },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true });

export default mongoose.model('Incident', incidentSchema);
