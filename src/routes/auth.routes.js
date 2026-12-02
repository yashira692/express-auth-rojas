import express from 'express';
import { authController } from '../controllers/authController.js';
import { verifyToken } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/register', authController.register);
router.post('/login', authController.login);
router.get('/profile', verifyToken, authController.profile);   // ruta protegida
router.get('/users', verifyToken, authController.listUsers);   // ruta protegida

export default router;
