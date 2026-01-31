import { Router } from 'express';
import { register, login, deleteAccount } from '../controllers/auth';
import { authMiddleware } from '../middleware/auth';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.delete('/account', authMiddleware, deleteAccount);

export default router;
