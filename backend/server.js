/*import 'dotenv/config';          // ladataan .env heti alussa
import express from 'express';
import cors from 'cors';
import { connectDB } from './db.js';
import bookRoutes from './routes/books.js';
import authRoutes from './routes/auth.js';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware: JSON-pyyntörunko ja CORS
app.use(cors());
app.use(express.json());

// Reitit
app.use('/api/books', bookRoutes);

app.use('/api/auth', authRoutes);

// Käynnistys: yhdistä tietokantaan ensin, sitten kuuntele
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Backend käynnissä: http://localhost:${PORT}`);
  });
});
*/

import app from './app.js';
import { connectDB } from './db.js';

const PORT = process.env.PORT || 3001;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Palvelin käynnissä: http://localhost:${PORT}`);
  });
});