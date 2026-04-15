import { Router } from 'express';
import { patients } from '../../seed/data';

const router = Router();

// GET /patients
router.get('/', (req, res) => {
  res.json(patients);
});

// GET /patients/:id
router.get('/:id', (req, res) => {
  const patient = patients.find(p => p.id === req.params.id);
  if (!patient) return res.status(404).json({ error: 'Patient not found' });
  res.json(patient);
});

// POST /patients
router.post('/', (req, res) => {
  const newPatient = { ...req.body, id: `p${patients.length + 1}` };
  patients.push(newPatient);
  res.status(201).json(newPatient);
});

// PUT /patients/:id
router.put('/:id', (req, res) => {
  const idx = patients.findIndex(p => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Patient not found' });
  patients[idx] = { ...patients[idx], ...req.body };
  res.json(patients[idx]);
});

export default router;
