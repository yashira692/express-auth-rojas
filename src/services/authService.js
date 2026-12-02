import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { userRepository } from '../repositories/userRepository.js';

function createError(status, message) {
  const err = new Error(message);
  err.status = status;
  return err;
}

export const authService = {
  async register({ name, email, password }) {
    if (!name || !email || !password) throw createError(400, 'name, email y password son obligatorios');
    if (password.length < 6) throw createError(400, 'La contraseña debe tener al menos 6 caracteres');

    const exists = await userRepository.getByEmail(email);
    if (exists) throw createError(409, 'El correo ya está registrado');

    const hashed = await bcrypt.hash(password, 10);
    return userRepository.create({ name, email, password: hashed });
  },

  async login({ email, password }) {
    if (!email || !password) throw createError(400, 'email y password son obligatorios');

    const user = await userRepository.getByEmail(email);
    if (!user) throw createError(401, 'Credenciales inválidas');

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) throw createError(401, 'Credenciales inválidas');

    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '1h' }
    );
    return { token, user };
  },

  profile: (id) => userRepository.getById(id),
  listUsers: () => userRepository.getAll()
};
