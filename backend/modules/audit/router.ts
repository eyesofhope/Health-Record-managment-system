import { Router } from 'express';
import { auditLogs } from '../../seed/data';

const router = Router();

// GET /audit-logs
router.get('/', (req, res) => {
  res.json(auditLogs);
});

// POST /audit-logs
router.post('/', (req, res) => {
  const newLog = { ...req.body, id: `al${auditLogs.length + 1}` };
  auditLogs.push(newLog);
  res.status(201).json(newLog);
});

export default router;
