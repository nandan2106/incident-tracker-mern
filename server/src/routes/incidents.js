import { Router } from 'express';
import Incident, { canMove, SEVERITIES, STATUSES } from '../models/Incident.js';

const router = Router();
const FIELDS = ['title', 'service', 'description', 'severity', 'status', 'assignee'];

// Copy only the fields a client is allowed to set
const pick = (body = {}) =>
  Object.fromEntries(FIELDS.filter((f) => f in body).map((f) => [f, body[f]]));

router.get('/', async (req, res) => {
  const { status, severity } = req.query;
  const filter = {};
  if (STATUSES.includes(status)) filter.status = status;
  if (SEVERITIES.includes(severity)) filter.severity = severity;
  res.json(await Incident.find(filter).sort({ createdAt: -1 }));
});

router.post('/', async (req, res) => {
  const incident = await Incident.create({ ...pick(req.body), status: 'Open', createdBy: req.userId });
  res.status(201).json(incident);
});

router.patch('/:id', async (req, res) => {
  const incident = await Incident.findById(req.params.id);
  if (!incident) return res.status(404).json({ message: 'Incident not found' });

  const changes = pick(req.body);
  if (changes.status && !canMove(incident.status, changes.status)) {
    return res.status(400).json({ message: `Cannot move from ${incident.status} to ${changes.status}` });
  }
  incident.set(changes);
  res.json(await incident.save());
});

router.delete('/:id', async (req, res) => {
  const incident = await Incident.findById(req.params.id);
  if (!incident) return res.status(404).json({ message: 'Incident not found' });
  if (String(incident.createdBy) !== req.userId) {
    return res.status(403).json({ message: 'Only the creator can delete this incident' });
  }
  await incident.deleteOne();
  res.status(204).end();
});

export default router;
