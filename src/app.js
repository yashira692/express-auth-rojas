import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.routes.js';

const app = express();

app.use(cors());
app.use(express.json());

// Ruta raíz: permite comprobar desde el navegador que el API está en línea
app.get('/', (req, res) => {
  res.json({
    api: 'express-auth-rojas',
    status: 'online',
    author: 'Yashira Rojas Alarcon',
    endpoints: {
      register: 'POST /api/auth/register',
      login: 'POST /api/auth/login',
      profile: 'GET /api/auth/profile (Bearer token)',
      users: 'GET /api/auth/users (Bearer token)'
    }
  });
});

app.use('/api/auth', authRoutes);

// Manejo centralizado de errores
app.use((err, req, res, _next) => {
  if (err.code === 11000) return res.status(409).json({ message: 'El correo ya está registrado' });
  res.status(err.status || 500).json({ message: err.message || 'Error interno del servidor' });
});

export default app;
