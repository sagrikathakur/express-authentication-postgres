import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import cookieParser from 'cookie-parser';
import pool from './config/db.js';
import authRoutes from './routes/authRoutes.js';

const app = express();

// Database connection check
pool.query('SELECT NOW()')
  .then(res => console.log('PostgreSQL connected success at:', res.rows[0].now))
  .catch(err => console.error('Database connection error:', err));

const port = process.env.port || 4000;

app.use(express.json());

app.use(cookieParser());

app.use(cors({ credentials: true, origin: 'http://localhost:5173' }));

app.use('/api/auth', authRoutes);

app.get('/', (req, res) => res.send('API working'))

app.listen(port, () =>
  console.log(`server started on port ${port}`))