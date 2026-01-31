import { Router } from 'express';
import { getBudgets, setBudget, deleteBudget } from '../controllers/budgets';

const router = Router();

router.get('/', getBudgets);
router.post('/', setBudget);
router.delete('/:id', deleteBudget);

export default router;
