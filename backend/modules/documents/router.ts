import { Router } from 'express';
import { documents } from '../../seed/data';

const router = Router();

// GET /documents
router.get('/', (req, res) => {
  res.json(documents);
});

// POST /documents
router.post('/', (req, res) => {
  const newDocument = { ...req.body, id: `d${documents.length + 1}` };
  documents.push(newDocument);
  res.status(201).json(newDocument);
});

export default router;
