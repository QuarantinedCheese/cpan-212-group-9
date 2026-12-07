import { Router } from 'express';
import { register, login, logout, me } from '../controllers/users.controllers.js';
import { requireAuth } from '../middleware/require-auth.js';
import { registerLimiter, loginLimiter } from '../middleware/auth-rate-limit.js';

export const authRouter = Router();

authRouter.post('/register', registerLimiter, register);
authRouter.post('/login', loginLimiter, login);
authRouter.post('/logout', logout);
authRouter.get('/me', requireAuth, me);