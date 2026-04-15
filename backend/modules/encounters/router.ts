import { Router } from 'express';
import { encounters } from '../../seed/data';

const router = Router();

// GET /encounters
router.get('/', (req, res) => {
  res.json(encounters);
});

// POST /encounters
router.post('/', (req, res) => {
  const newEncounter = { ...req.body, id: `e${encounters.length + 1}` };
  encounters.push(newEncounter);
  res.status(201).json(newEncounter);
});

export default router;
