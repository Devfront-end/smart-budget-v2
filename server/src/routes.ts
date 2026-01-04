import { Router } from 'express';
import { prisma } from './db';

const router = Router();

// Middleware to simulate logged in user (since we don't have full auth yet)
// We'll use the user created in the seed
const getUserId = async () => {
  const user = await prisma.user.findUnique({ where: { email: 'jules@example.com' } });
  if (!user) throw new Error('User not found. Please run seed.');
  return user.id;
}

// Health Check
router.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// --- Categories ---

// List Categories
router.get('/categories', async (req, res) => {
  try {
    const userId = await getUserId();
    const categories = await prisma.category.findMany({
      where: { userId },
      orderBy: { name: 'asc' }
    });
    res.json(categories);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
});

// Create Category
router.post('/categories', async (req, res) => {
  try {
    const userId = await getUserId();
    const { name, color, type } = req.body;

    if (!name) {
      res.status(400).json({ error: 'Name is required' });
      return;
    }

    // Default to EXPENSE if not provided
    const categoryType = type || 'EXPENSE';

    const category = await prisma.category.create({
      data: {
        name,
        color,
        type: categoryType,
        userId
      }
    });

    res.json(category);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create category' });
  }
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
