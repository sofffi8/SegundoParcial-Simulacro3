import express from 'express';
import cors from 'cors';
import turnoRoutes from './routes/turnoRoutes.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/', turnoRoutes);

export default app;