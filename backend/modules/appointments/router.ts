import { Router } from 'express';
import { appointments } from '../../seed/data';

const router = Router();

// GET /appointments
router.get('/', (req, res) => {
  res.json(appointments);
});

// POST /appointments
router.post('/', (req, res) => {
  const newAppointment = { ...req.body, id: `a${appointments.length + 1}` };
  appointments.push(newAppointment);
  res.status(201).json(newAppointment);
});

// PATCH /appointments/:id/status
router.patch('/:id/status', (req, res) => {
  const idx = appointments.findIndex(a => a.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Appointment not found' });
  appointments[idx].status = req.body.status;
  res.json(appointments[idx]);
});

export default router;
