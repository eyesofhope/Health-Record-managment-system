import { Router } from 'express';
import { invoices } from '../../seed/data';

const router = Router();


// GET /billing (for compatibility with frontend)
router.get('/', (req, res) => {
  res.json(invoices);
});

// GET /billing/invoices
router.get('/invoices', (req, res) => {
  res.json(invoices);
});

export default router;
