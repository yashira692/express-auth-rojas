import { authService } from '../services/authService.js';

export const authController = {
  async register(req, res, next) {
    try {
      const user = await authService.register(req.body);
      res.status(201).json({ message: 'Usuario registrado', user });
    } catch (err) { next(err); }
  },

  async login(req, res, next) {
    try {
      const { token, user } = await authService.login(req.body);
      res.json({ message: 'Login exitoso', token, user });
    } catch (err) { next(err); }
  },

  async profile(req, res, next) {
    try {
      const user = await authService.profile(req.user.id);
      if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });
      res.json(user);
    } catch (err) { next(err); }
  },

  async listUsers(req, res, next) {
    try {
      res.json(await authService.listUsers());
    } catch (err) { next(err); }
  }
};
