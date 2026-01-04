import { Router } from 'express';

const router = Router();

// Health Check
router.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Auth Routes (Placeholder)
router.post('/auth/register', (req, res) => {
  res.status(501).json({ message: 'Not implemented' });
});

router.post('/auth/login', (req, res) => {
  res.status(501).json({ message: 'Not implemented' });
});

// Data Routes (Placeholder)
router.get('/budgets', (req, res) => {
  res.status(501).json({ message: 'Not implemented' });
});

export default router;
