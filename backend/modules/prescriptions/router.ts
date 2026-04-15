import { Router } from 'express';
import { prescriptions } from '../../seed/data';

const router = Router();

// GET /prescriptions
router.get('/', (req, res) => {
  res.json(prescriptions);
});

// POST /prescriptions
router.post('/', (req, res) => {
  const newPrescription = { ...req.body, id: `pr${prescriptions.length + 1}` };
  prescriptions.push(newPrescription);
  res.status(201).json(newPrescription);
});

export default router;
